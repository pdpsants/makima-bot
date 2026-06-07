import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { generateProfessionalServer } from "../systems/serverBuilder";
import { getGuildConfig } from "../systems/config";
import { buildStatusPage } from "../systems/menu";

export const command: Command = {
  name: "setup",
  aliases: ["painel", "config"],
  description: "Painel profissional de configuracao do bot.",
  usage: "mk!setup status | mk!setup rapido",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild, PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageRoles],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    if (["rapido", "quick", "premium"].includes(sub)) {
      const result = await generateProfessionalServer(message.guild, true);
      await message.reply(`Setup concluido: ${Object.keys(result.roles).length} cargos, ${Object.keys(result.categories).length} categorias e ${Object.keys(result.textChannels).length} canais.`);
      return;
    }
    getGuildConfig(message.guild.id);
    await message.reply({ embeds: [buildStatusPage(message.guild.id)] });
  }
};
