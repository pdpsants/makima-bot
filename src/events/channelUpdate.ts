import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"channelUpdate"> = {
  name: "channelUpdate",
  async execute(_client, oldChannel, newChannel) {
    if (!("guild" in newChannel)) return;
    const changes: string[] = [];

    if ("name" in oldChannel && "name" in newChannel && oldChannel.name !== newChannel.name) {
      changes.push(`Nome: ${oldChannel.name} -> ${newChannel.name}`);
    }
    if ("parentId" in oldChannel && "parentId" in newChannel && oldChannel.parentId !== newChannel.parentId) {
      changes.push(`Categoria alterada: ${oldChannel.parentId ?? "nenhuma"} -> ${newChannel.parentId ?? "nenhuma"}`);
    }
    if (!changes.length) return;

    await sendGuildLog(newChannel.guild, {
      title: "Canal atualizado",
      description: `Canal: ${newChannel}\n${changes.join("\n")}`,
      color: 0xffcc00
    });
  }
};
