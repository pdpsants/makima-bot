import { ChannelType, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { updateGuildConfig } from "../systems/config";
import { buildVerificationPanel } from "../systems/verification";

export const command: Command = {
  name: "verificacao",
  aliases: ["verify", "verificar"],
  description: "Configura verificacao por botao.",
  usage: "mk!verificacao cargo @role | painel #canal | on | off",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    if (["on", "off"].includes(sub)) {
      updateGuildConfig(message.guild.id, (draft) => { draft.verification.enabled = sub === "on"; });
      await message.reply(`Verificacao ${sub === "on" ? "ativada" : "desativada"}.`);
      return;
    }
    if (sub === "cargo") {
      const role = message.mentions.roles.first();
      if (!role) { await message.reply("Marque o cargo de verificado."); return; }
      updateGuildConfig(message.guild.id, (draft) => { draft.verification.enabled = true; draft.verification.roleId = role.id; });
      await message.reply(`Cargo definido: ${role}.`);
      return;
    }
    if (sub === "painel") {
      const channel = message.mentions.channels.first() ?? message.channel;
      if (channel.type !== ChannelType.GuildText) return;
      updateGuildConfig(message.guild.id, (draft) => { draft.verification.enabled = true; draft.verification.channelId = channel.id; });
      await channel.send(buildVerificationPanel());
      await message.reply(`Painel enviado em ${channel}.`);
      return;
    }
    await message.reply("Use `mk!verificacao cargo @role` ou `mk!verificacao painel #canal`.");
  }
};
