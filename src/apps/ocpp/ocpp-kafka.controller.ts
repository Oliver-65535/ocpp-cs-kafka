import { Controller } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { KafkaTopics } from "../../shared/kafka/topics";
import { OCPP } from "../../shared/ocpp";
import { CentralSystemService } from "./central-system.service";

@Controller()
export class OcppKafkaController {
  constructor(private readonly centralSystem: CentralSystemService) {}

  @MessagePattern(KafkaTopics.OcppCall)
  callChargePoint(@Payload() payload: OCPP.Call) {
    console.log("OcppCall payload", payload);
    return this.centralSystem.callChargePoint(payload);
  }
}
