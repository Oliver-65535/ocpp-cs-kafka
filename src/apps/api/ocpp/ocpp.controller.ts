import { Controller } from "@nestjs/common";
import { MessagePattern, EventPattern, Payload } from "@nestjs/microservices";
import { KafkaTopics } from "../../../shared/kafka/topics";
import { OCPP } from "../../../shared/ocpp";
import { OcppService } from "./ocpp.service";

@Controller()
export class OcppController {
  constructor(private readonly ocppService: OcppService) {}

  @EventPattern(KafkaTopics.ApiChargePointEvent)
  handleChargePointEvent(@Payload() payload: OCPP.Event) {
    console.log("ApiChargePointEvent payload", payload);
    return this.ocppService.handleChargePointEvent(payload);
  }

  @MessagePattern(KafkaTopics.ApiChargePointEvent)
  handleChargePointRpcEvent(@Payload() payload: OCPP.Event) {
    console.log("ApiChargePointRpcEvent payload", payload);
    return this.ocppService.handleChargePointEvent(payload);
  }
}
