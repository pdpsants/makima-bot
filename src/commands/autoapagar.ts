import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig, updateGuildConfig } from "../systems/config";

export const command: Command = {
  name: "autoapagar",
  aliases: ["apagarcmd", "deletecmd"],
  description: "Liga/desliga apagar mensagem do comando apos aplicar.",
  usage: "mk!autoapagar on|off",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    const value = args[0]?.toLowerCase();
    if (!["on", "off"].includes(value ?? "")) {
      await message.reply(`Autoapagar esta ${getGuildConfig(message.guild.id).commands.deleteAfterUse ? "ativo" : "off"}.`);
      return;
    }
    updateGuildConfig(message.guild.id, (draft) => { draft.commands.deleteAfterUse = value === "on"; });
    await message.reply(`Autoapagar ${value === "on" ? "ativado" : "desativado"}.`);
  }
};
