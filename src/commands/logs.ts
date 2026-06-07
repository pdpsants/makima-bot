import { ChannelType, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { updateGuildConfig } from "../systems/config";
import { sendGuildLog } from "../systems/logs";

export const command: Command = {
  name: "logs",
  aliases: ["log"],
  description: "Configura o canal de logs.",
  usage: "mk!logs #canal | mk!logs off",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    if (["off", "desligar"].includes(args[0]?.toLowerCase())) {
      updateGuildConfig(message.guild.id, (draft) => { draft.logs.enabled = false; });
      await message.reply("Logs desativados.");
      return;
    }
    const channel = message.mentions.channels.first() ?? (args[0] ? await message.guild.channels.fetch(args[0]).catch(() => null) : null);
    if (!channel || channel.type !== ChannelType.GuildText) {
      await message.reply("Marque um canal de texto. Ex: `mk!logs #logs`");
      return;
    }
    updateGuildConfig(message.guild.id, (draft) => { draft.logs.enabled = true; draft.logs.channelId = channel.id; });
    await message.reply(`Logs ativados em ${channel}.`);
    await sendGuildLog(message.guild, { title: "Logs configurados", description: `${message.author.tag} configurou os logs.`, color: 0x2cff8f });
  }
};
