import { BotEvent } from "../structs/types/events";
import { limitText, sendGuildLog } from "../systems/logs";

export const event: BotEvent<"messageUpdate"> = {
  name: "messageUpdate",
  async execute(_client, oldMessage, newMessage) {
    if (!newMessage.guild || newMessage.author?.bot) return;
    if (!oldMessage.content || !newMessage.content || oldMessage.content === newMessage.content) return;
    await sendGuildLog(newMessage.guild, {
      title: "Mensagem editada",
      description: `Canal: ${newMessage.channel}\nAutor: ${newMessage.author?.tag ?? "desconhecido"}`,
      color: 0xffcc00,
      fields: [
        { name: "Antes", value: limitText(oldMessage.content) },
        { name: "Depois", value: limitText(newMessage.content) }
      ]
    });
  }
};
