import { ChannelType, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { buildTicketPanel, closeTicketChannel, createTicketChannel, getTicketOwnerId } from "../systems/tickets";
import { updateGuildConfig } from "../systems/config";

export const command: Command = {
  name: "ticket",
  aliases: ["tickets", "suporte"],
  description: "Sistema de atendimento por tickets.",
  usage: "mk!ticket abrir | painel #canal | cargo @role | fechar",
  guildOnly: true,
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "abrir";
    if (sub === "abrir") {
      const channel = await createTicketChannel(message.guild, message.author, args.slice(1).join(" ") || "Atendimento");
      await message.reply(`Ticket aberto: ${channel}`);
      return;
    }
    if (sub === "fechar") {
      if (message.channel.type !== ChannelType.GuildText) return;
      const ownerId = getTicketOwnerId(message.guild.id, message.channel.id);
      const canClose = message.member?.permissions.has(PermissionFlagsBits.ManageChannels) || ownerId === message.author.id;
      if (!canClose) {
        await message.reply("Apenas o dono do ticket ou a equipe pode fechar.");
        return;
      }
      await closeTicketChannel(message.guild, message.channel, message.author);
      return;
    }
    if (!message.member?.permissions.has(PermissionFlagsBits.ManageChannels)) {
      await message.reply("Voce precisa de Gerenciar Canais para configurar tickets.");
      return;
    }
    if (sub === "painel") {
      const channel = message.mentions.channels.first() ?? message.channel;
      if (channel.type !== ChannelType.GuildText) return;
      await channel.send(buildTicketPanel());
      await message.reply(`Painel enviado em ${channel}.`);
      return;
    }
    if (sub === "cargo") {
      const role = message.mentions.roles.first();
      if (!role) {
        await message.reply("Marque o cargo da equipe.");
        return;
      }
      updateGuildConfig(message.guild.id, (draft) => { draft.tickets.supportRoleId = role.id; });
      await message.reply(`Cargo de suporte definido como ${role}.`);
      return;
    }
    await message.reply("Use `mk!ticket abrir`, `mk!ticket painel #canal`, `mk!ticket cargo @role` ou `mk!ticket fechar`.");
  }
};
