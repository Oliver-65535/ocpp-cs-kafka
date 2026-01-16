import "reflect-metadata";
import { ClientProxyFactory, Transport } from "@nestjs/microservices";
import { lastValueFrom } from "rxjs";
import { KafkaTopics } from "../shared/kafka/topics";
import { OCPP } from "../shared/ocpp";

async function main() {
  const brokers = (process.env.KAFKA_BROKERS || "localhost:9092")
    .split(",")
    .map((b: string) => b.trim());

  const client = ClientProxyFactory.create({
    transport: Transport.KAFKA,
    options: {
      client: { brokers, clientId: "e2e-api-client" },
      consumer: { groupId: "e2e-api-client-consumer" },
    },
  });

  // Subscribe to response topics for RPC
  (client as any).subscribeToResponseOf(KafkaTopics.ApiChargePointEvent);
  await client.connect();

  const event: OCPP.Event = OCPP.Event.create(
    "CP_E2E",
    OCPP.CallAction.BootNotification,
    { chargePointVendor: "e2e", chargePointModel: "e2e" }
  );

  const response = await lastValueFrom(
    client.send(KafkaTopics.ApiChargePointEvent, event)
  );

  await client.close();
  console.log(JSON.stringify(response));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
