import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"threadUpdate"> = {
  name: "threadUpdate",
  async execute(_client, oldThread, newThread) {
    const changes: string[] = [];
    if (oldThread.name !== newThread.name) changes.push(`Nome: ${oldThread.name} -> ${newThread.name}`);
    if (oldThread.archived !== newThread.archived) changes.push(`Arquivado: ${oldThread.archived ? "sim" : "nao"} -> ${newThread.archived ? "sim" : "nao"}`);
    if (oldThread.locked !== newThread.locked) changes.push(`Bloqueado: ${oldThread.locked ? "sim" : "nao"} -> ${newThread.locked ? "sim" : "nao"}`);
    if (!changes.length) return;

    await sendGuildLog(newThread.guild, {
      title: "Topico atualizado",
      description: `Topico: ${newThread}\n${changes.join("\n")}`,
      color: 0xffcc00
    });
  }
};
