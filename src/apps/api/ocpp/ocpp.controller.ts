import { Controller } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { KafkaTopics } from "../../../shared/kafka/topics";
import { OCPP } from "../../../shared/ocpp";
import { OcppService } from "./ocpp.service";

@Controller()
export class OcppController {
  constructor(private readonly ocppService: OcppService) {}

  @MessagePattern(KafkaTopics.ApiChargePointEvent)
  handleChargePointEvent(@Payload() payload: OCPP.Event) {
    return this.ocppService.handleChargePointEvent(payload);
  }
}
