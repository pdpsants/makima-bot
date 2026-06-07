import { BotEvent } from "../structs/types/events";
import { limitText, sendGuildLog } from "../systems/logs";

export const event: BotEvent<"messageDelete"> = {
  name: "messageDelete",
  async execute(_client, message) {
    if (!message.guild || message.author?.bot) return;
    await sendGuildLog(message.guild, {
      title: "Mensagem apagada",
      description: `Canal: ${message.channel}\nAutor: ${message.author?.tag ?? "desconhecido"}\nConteudo: ${limitText(message.content || "Sem conteudo")}`,
      color: 0xffcc00
    });
  }
};
