import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { ConfigService } from "@nestjs/config";
import { ApiModule } from "./api.module";

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);
  const config = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  const brokers = (process.env.KAFKA_BROKERS || "localhost:9092")
    .split(",")
    .map((b) => b.trim());
  const clientId = process.env.API_KAFKA_CLIENT_ID || "api";
  const groupId = process.env.API_KAFKA_GROUP_ID || "api-consumer";

  await app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: { brokers, clientId },
      consumer: { groupId },
    },
  });
  await app.startAllMicroservices();

  const port = parseInt(process.env.API_HTTP_PORT || "3000", 10);
  await app.listen(port);
}

bootstrap();
