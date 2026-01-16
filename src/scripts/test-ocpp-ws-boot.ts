import "reflect-metadata";
import { RPCClient } from "ocpp-rpc";

async function main() {
  const endpoint = process.env.OCPP_WS_ENDPOINT || "ws://localhost:3001";

  const client = new RPCClient({
    endpoint,
    identity: "CP_E2E",
    protocols: ["ocpp1.6"],
    strictMode: true,
    strictModeValidators: [],
    reconnect: true,
    callTimeoutMs: 30000,
    pingIntervalMs: 60000,
    deferPingsOnActivity: true,
    respondWithDetailedErrors: true,
    callConcurrency: 1,
    maxBadMessages: 10,
    maxReconnects: 5,
    password: null,
    wsOpts: {},
    headers: {},
    backoff: {
      initialDelay: 1000,
      maxDelay: 30000,
      factor: 1.5,
      randomisationFactor: 0.1,
    },
  });

  await client.connect();

  const boot = await client.call("BootNotification", {
    chargePointVendor: "e2e",
    chargePointModel: "e2e",
  });

  console.log(JSON.stringify(boot));

  await client.close({
    code: 1000,
    reason: "done",
    awaitPending: true,
    force: true,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
