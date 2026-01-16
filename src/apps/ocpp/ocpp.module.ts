import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { OcppKafkaController } from "./ocpp-kafka.controller";
import { CentralSystemService } from "./central-system.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ClientsModule.register([
      {
        name: "API_CLIENT",
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: process.env.OCPP_KAFKA_CLIENT_ID || "ocpp",
            brokers: (process.env.KAFKA_BROKERS || "localhost:9092")
              .split(",")
              .map((b) => b.trim()),
          },
          consumer: {
            groupId: process.env.OCPP_KAFKA_GROUP_ID || "ocpp-consumer",
          },
        },
      },
    ]),
  ],
  controllers: [OcppKafkaController],
  providers: [CentralSystemService],
})
export class OcppModule {}

