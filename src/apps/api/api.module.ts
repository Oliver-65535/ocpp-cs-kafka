import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { OcppService } from "./ocpp/ocpp.service";
import { OcppController } from "./ocpp/ocpp.controller";
import { HealthController } from "./health.controller";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ClientsModule.register([
      {
        name: "OCPP_CLIENT",
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: process.env.API_KAFKA_CLIENT_ID || "api",
            brokers: (process.env.KAFKA_BROKERS || "localhost:9092")
              .split(",")
              .map((b) => b.trim()),
          },
          consumer: {
            groupId: process.env.API_KAFKA_GROUP_ID || "api-consumer",
          },
        },
      },
    ]),
  ],
  controllers: [HealthController, OcppController],
  providers: [OcppService],
})
export class ApiModule {}

