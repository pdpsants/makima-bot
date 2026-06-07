import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig } from "../systems/config";
import { buildMainMenu } from "../systems/menu";

export const command: Command = {
  name: "menu",
  aliases: ["painelbot", "dashboard"],
  description: "Envia o menu interativo principal.",
  usage: "mk!menu",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message) {
    if (!message.guild || !("send" in message.channel)) return;
    await message.channel.send(buildMainMenu(getGuildConfig(message.guild.id).prefix));
  }
};
