import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"threadCreate"> = {
  name: "threadCreate",
  async execute(_client, thread) {
    await sendGuildLog(thread.guild, {
      title: "Topico criado",
      description: `Topico: ${thread}\nNome: ${thread.name}\nID: ${thread.id}`,
      color: 0x57f287
    });
  }
};
