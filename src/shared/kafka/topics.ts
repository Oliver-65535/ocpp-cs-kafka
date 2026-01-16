export const KafkaTopics = {
  OcppCall: "ocpp.call",
  ApiChargePointEvent: "api.chargepoint.event",
  ChargePointEvent: "chargepoint.event",
} as const;

export type KafkaTopic = (typeof KafkaTopics)[keyof typeof KafkaTopics];

