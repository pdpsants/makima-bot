"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
exports.command = {
    name: "ping",
    description: "Mostra a latencia do bot.",
    usage: "mk!ping",
    async execute(message, _args, client) {
        const sent = await message.reply("Calculando...");
        await sent.edit(`Pong: ${sent.createdTimestamp - message.createdTimestamp}ms | API: ${Math.round(client.ws.ping)}ms`);
    }
};
