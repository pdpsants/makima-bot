import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"guildUpdate"> = {
  name: "guildUpdate",
  async execute(_client, oldGuild, newGuild) {
    const changes: string[] = [];
    if (oldGuild.name !== newGuild.name) changes.push(`Nome: ${oldGuild.name} -> ${newGuild.name}`);
    if (oldGuild.icon !== newGuild.icon) changes.push("Icone do servidor alterado.");
    if (oldGuild.verificationLevel !== newGuild.verificationLevel) changes.push(`Verificacao: ${oldGuild.verificationLevel} -> ${newGuild.verificationLevel}`);
    if (!changes.length) return;

    await sendGuildLog(newGuild, {
      title: "Servidor atualizado",
      description: changes.join("\n"),
      color: 0xffcc00
    });
  }
};
