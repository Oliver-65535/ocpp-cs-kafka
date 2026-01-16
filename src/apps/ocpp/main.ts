import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { OcppModule } from "./ocpp.module";

async function bootstrap() {
  const brokers = (process.env.KAFKA_BROKERS || "localhost:9092")
    .split(",")
    .map((b) => b.trim());
  const clientId = process.env.OCPP_KAFKA_CLIENT_ID || "ocpp";
  const groupId = process.env.OCPP_KAFKA_GROUP_ID || "ocpp-consumer";

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    OcppModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: { brokers, clientId },
        consumer: { groupId },
      },
    }
  );

  await app.listen();
}

bootstrap();
