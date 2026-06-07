"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const ExtendedClient_1 = require("./structs/ExtendedClient");
const loader_1 = require("./systems/loader");
const client = new ExtendedClient_1.ExtendedClient();
async function main() {
    await (0, loader_1.loadCommands)(client);
    await (0, loader_1.loadEvents)(client, { includeReady: true });
    client.start();
}
main().catch((error) => {
    console.error("[ERRO] Falha ao iniciar o bot:", error);
});
