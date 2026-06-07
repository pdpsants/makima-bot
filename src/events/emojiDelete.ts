import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"emojiDelete"> = {
  name: "emojiDelete",
  async execute(_client, emoji) {
    await sendGuildLog(emoji.guild, {
      title: "Emoji deletado",
      description: `Nome: ${emoji.name ?? "sem nome"}\nID: ${emoji.id}`,
      color: 0xed4245
    });
  }
};
