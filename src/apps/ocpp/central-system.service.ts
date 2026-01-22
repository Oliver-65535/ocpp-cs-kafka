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

    this.server.auth((accept, reject, handshake) => {
      // accept the incoming client
      accept({
        // anything passed to accept() will be attached as a 'session' property of the client.
        sessionId: `${handshake.identity}`,
      });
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

      for (const action of Object.values(OCPP.CallAction)) {
        client.handle(action, async (payload: { params?: any }) => {
          const params = payload.params;
          console.log(`${action} params`, params);

          const event = OCPP.Event.create(chargePointId, action as any, params);

          if (OCPP.CallActionsWithoutResponse.includes(action)) {
            this.apiClient.emit(KafkaTopics.ChargePointEvent, event);
            return {};
          }

          try {
            const response = await lastValueFrom(
              this.apiClient.send(KafkaTopics.ApiChargePointEvent, event)
            );
            return response;
          } catch (err) {
            console.error(`${action} handler error`, err);
            throw err;
          }
        });
      }

      // Override Heartbeat to handle it locally
      client.handle("Heartbeat", async () => {
        console.log("Heartbeat");
        return { currentTime: new Date().toISOString() };
      });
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
