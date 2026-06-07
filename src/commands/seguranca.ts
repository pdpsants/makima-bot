import { EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig, updateGuildConfig } from "../systems/config";

function toggle(value: string | undefined) {
  if (["on", "ativar", "ligar"].includes(value?.toLowerCase() ?? "")) return true;
  if (["off", "desativar", "desligar"].includes(value?.toLowerCase() ?? "")) return false;
  return null;
}

export const command: Command = {
  name: "seguranca",
  aliases: ["security"],
  description: "Configura anti-flood e anti-raid.",
  usage: "mk!seguranca status | antiflood on | antiraid on",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    if (sub === "status") {
      const config = getGuildConfig(message.guild.id).security;
      await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle("Seguranca").addFields(
        { name: "Anti-flood", value: config.antiFlood.enabled ? "Ativo" : "Off", inline: true },
        { name: "Anti-raid", value: config.antiRaid.enabled ? "Ativo" : "Off", inline: true }
      )] });
      return;
    }
    const enabled = toggle(args[1]);
    if (enabled === null) {
      await message.reply("Use `mk!seguranca antiflood on|off` ou `mk!seguranca antiraid on|off`.");
      return;
    }
    updateGuildConfig(message.guild.id, (draft) => {
      if (sub === "antiflood") draft.security.antiFlood.enabled = enabled;
      if (sub === "antiraid") draft.security.antiRaid.enabled = enabled;
    });
    await message.reply(`${sub} ${enabled ? "ativado" : "desativado"}.`);
  }
};
