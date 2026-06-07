import { Command } from "../structs/types/commands";

export const command: Command = {
  name: "ping",
  description: "Mostra a latencia do bot.",
  usage: "mk!ping",
  async execute(message, _args, client) {
    const sent = await message.reply("Calculando...");
    await sent.edit(`Pong: ${sent.createdTimestamp - message.createdTimestamp}ms | API: ${Math.round(client.ws.ping)}ms`);
  }
};
