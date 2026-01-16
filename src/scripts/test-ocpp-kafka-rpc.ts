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
      client: { brokers, clientId: "e2e-ocpp-client" },
      consumer: { groupId: "e2e-ocpp-client-consumer" },
    },
  });

  // Subscribe to response topics for RPC
  (client as any).subscribeToResponseOf(KafkaTopics.OcppCall);
  await client.connect();

  const req: OCPP.Call = OCPP.Call.create(
    "CP_NOT_CONNECTED",
    OCPP.CallAction.GetConfiguration,
    {}
  );

  const response = await lastValueFrom(client.send(KafkaTopics.OcppCall, req));
  await client.close();
  console.log(JSON.stringify(response));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
