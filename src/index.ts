import "dotenv/config";
import { ExtendedClient } from "./structs/ExtendedClient";
import { loadCommands, loadEvents } from "./systems/loader";

const client = new ExtendedClient();

async function main() {
  await loadCommands(client);
  await loadEvents(client, { includeReady: true });
  client.start();
}

main().catch((error) => {
  console.error("[ERRO] Falha ao iniciar o bot:", error);
});
