import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"emojiUpdate"> = {
  name: "emojiUpdate",
  async execute(_client, oldEmoji, newEmoji) {
    if (oldEmoji.name === newEmoji.name) return;
    await sendGuildLog(newEmoji.guild, {
      title: "Emoji atualizado",
      description: `${newEmoji}\nNome: ${oldEmoji.name ?? "sem nome"} -> ${newEmoji.name ?? "sem nome"}`,
      color: 0xffcc00
    });
  }
};
