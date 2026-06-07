import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"threadDelete"> = {
  name: "threadDelete",
  async execute(_client, thread) {
    await sendGuildLog(thread.guild, {
      title: "Topico deletado",
      description: `Nome: ${thread.name}\nID: ${thread.id}`,
      color: 0xed4245
    });
  }
};
