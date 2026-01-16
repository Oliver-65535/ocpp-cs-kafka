import {
  Injectable,
  Inject,
  OnModuleInit,
  OnModuleDestroy,
} from "@nestjs/common";
import { ClientKafka } from "@nestjs/microservices";
import { lastValueFrom } from "rxjs";
import { KafkaTopics } from "../../shared/kafka/topics";
import { OCPP } from "../../shared/ocpp";
import { RPCServer, RPCClient } from "ocpp-rpc";

@Injectable()
export class CentralSystemService implements OnModuleInit, OnModuleDestroy {
  private server?: RPCServer;
  private clients = new Map<string, RPCClient>();

  constructor(@Inject("API_CLIENT") private readonly apiClient: ClientKafka) {}

  async onModuleInit() {
    this.apiClient.subscribeToResponseOf(KafkaTopics.ApiChargePointEvent);
    await this.apiClient.connect();

    const port = parseInt(process.env.OCPP_WS_PORT || "3001", 10);

    this.server = new RPCServer({
      protocols: ["ocpp1.6"],
      strictMode: true,
    });

    this.server.on("client", async (client: RPCClient) => {
      const chargePointId = client.identity;
      if (!chargePointId) {
        console.error("Client connected without identity");
        return;
      }
      this.clients.set(chargePointId, client);

      this.apiClient.emit(KafkaTopics.ChargePointEvent, {
        chargePointId,
        action: OCPP.CallAction.BootNotification,
        req: { chargePointVendor: "Unknown", chargePointModel: "Unknown" },
      } satisfies OCPP.Event);

      client.handle(
        "BootNotification",
        async ({ params }: { params?: Record<string, unknown> }) => {
          if (!params) {
            throw new Error("BootNotification params are required");
          }
          try {
            const event = OCPP.Event.create(
              chargePointId,
              OCPP.CallAction.BootNotification,
              params as any
            );
            const response = await lastValueFrom(
              this.apiClient.send<
                OCPP.BootNotification.ResponseDto,
                OCPP.Event
              >(KafkaTopics.ApiChargePointEvent, event)
            );
            return response;
          } catch (err) {
            console.error("BootNotification handler error", err);
            throw err;
          }
        }
      );

      client.handle("Heartbeat", async () => {
        return { currentTime: new Date().toISOString() };
      });

      client.handle(
        "StatusNotification",
        async ({ params }: { params?: Record<string, unknown> }) => {
          const event = OCPP.Event.create(
            chargePointId,
            OCPP.CallAction.StatusNotification,
            (params || {}) as any
          );
          this.apiClient.emit(KafkaTopics.ChargePointEvent, event);
          return {};
        }
      );
    });

    await this.server.listen(port);
  }

  async onModuleDestroy() {
    await this.apiClient.close();
    await this.server?.close({
      code: 1001,
      reason: "shutdown",
      awaitPending: true,
      force: true,
    });
  }

  async callChargePoint(request: OCPP.Call) {
    const client = this.clients.get(request.chargePointId);
    if (!client) {
      return { ok: false, error: "ChargePointNotConnected" };
    }
    return client.call(request.action, request.req);
  }
}
