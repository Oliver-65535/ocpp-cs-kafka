import { Injectable, Inject, OnModuleInit } from "@nestjs/common";
import { ClientKafka } from "@nestjs/microservices";
import { lastValueFrom } from "rxjs";
import { KafkaTopics } from "../../../shared/kafka/topics";
import { OCPP } from "../../../shared/ocpp";

@Injectable()
export class OcppService implements OnModuleInit {
  constructor(
    @Inject("OCPP_CLIENT") private readonly ocppClient: ClientKafka
  ) {}

  async onModuleInit() {
    this.ocppClient.subscribeToResponseOf(KafkaTopics.OcppCall);
    await this.ocppClient.connect();
  }

  async handleChargePointEvent(event: OCPP.Event) {
    if (event.action === OCPP.CallAction.BootNotification) {
      const response: OCPP.BootNotification.ResponseDto = {
        status: OCPP.RegistrationStatus.Accepted,
        currentTime: new Date().toISOString(),
        interval: 300,
      };
      return response;
    }

    return { ok: true };
  }

  async callChargePoint(request: OCPP.Call) {
    return lastValueFrom(this.ocppClient.send(KafkaTopics.OcppCall, request));
  }
}
