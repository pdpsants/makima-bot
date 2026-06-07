import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"roleUpdate"> = {
  name: "roleUpdate",
  async execute(_client, oldRole, newRole) {
    const changes: string[] = [];
    if (oldRole.name !== newRole.name) changes.push(`Nome: ${oldRole.name} -> ${newRole.name}`);
    if (oldRole.hexColor !== newRole.hexColor) changes.push(`Cor: ${oldRole.hexColor} -> ${newRole.hexColor}`);
    if (oldRole.mentionable !== newRole.mentionable) changes.push(`Mencionavel: ${oldRole.mentionable ? "sim" : "nao"} -> ${newRole.mentionable ? "sim" : "nao"}`);
    if (!changes.length) return;

    await sendGuildLog(newRole.guild, {
      title: "Cargo atualizado",
      description: `${newRole}\n${changes.join("\n")}`,
      color: 0xffcc00
    });
  }
};
