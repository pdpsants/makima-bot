import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig, updateGuildConfig } from "../systems/config";

export const command: Command = {
  name: "prefixo",
  aliases: ["prefix"],
  description: "Altera o prefixo do servidor.",
  usage: "mk!prefixo <novo>",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    const current = getGuildConfig(message.guild.id).prefix;
    const next = args[0];
    if (!next) {
      await message.reply(`Prefixo atual: \`${current}\``);
      return;
    }
    if (next.length > 5) {
      await message.reply("Use um prefixo com no maximo 5 caracteres.");
      return;
    }
    updateGuildConfig(message.guild.id, (draft) => { draft.prefix = next; });
    await message.reply(`Prefixo atualizado para \`${next}\`.`);
  }
};
