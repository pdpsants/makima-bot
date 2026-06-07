import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"emojiCreate"> = {
  name: "emojiCreate",
  async execute(_client, emoji) {
    await sendGuildLog(emoji.guild, {
      title: "Emoji criado",
      description: `${emoji} ${emoji.name ?? "sem nome"}\nID: ${emoji.id}`,
      color: 0x57f287
    });
  }
};
