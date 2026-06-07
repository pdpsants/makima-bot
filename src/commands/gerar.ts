import { ChannelType, EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { generateProfessionalCategories, generateProfessionalChannels, generateProfessionalRoles, generateProfessionalServer } from "../systems/serverBuilder";
import { buildTicketPanel } from "../systems/tickets";
import { buildVerificationPanel } from "../systems/verification";

function count(value: number, singular: string, plural: string) {
  return `${value} ${value === 1 ? singular : plural}`;
}

export const command: Command = {
  name: "gerar",
  aliases: ["generate", "estrutura", "template"],
  description: "Gera estrutura profissional com categorias, cargos, canais e paineis.",
  usage: "mk!gerar tudo | cargos | categorias | canais | paineis",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild, PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageRoles],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    if (sub === "status") {
      await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle("Gerador Profissional").setDescription("Use `mk!gerar tudo`, `mk!gerar cargos`, `mk!gerar categorias`, `mk!gerar canais` ou `mk!gerar paineis`.")] });
      return;
    }
    if (["cargos", "roles"].includes(sub)) {
      const roles = await generateProfessionalRoles(message.guild);
      await message.reply(`Cargos prontos: ${count(Object.keys(roles).length, "cargo", "cargos")}.`);
      return;
    }
    if (["categorias", "cats"].includes(sub)) {
      const roles = await generateProfessionalRoles(message.guild);
      const categories = await generateProfessionalCategories(message.guild, roles);
      await message.reply(`Categorias prontas: ${count(Object.keys(categories).length, "categoria", "categorias")}.`);
      return;
    }
    if (["canais", "channels"].includes(sub)) {
      const roles = await generateProfessionalRoles(message.guild);
      const result = await generateProfessionalChannels(message.guild, roles);
      await message.reply(`Canais prontos: ${count(Object.keys(result.textChannels).length, "texto", "textos")} e ${count(Object.keys(result.voiceChannels).length, "call", "calls")}.`);
      return;
    }
    if (["tudo", "full", "premium", "profissional"].includes(sub)) {
      const result = await generateProfessionalServer(message.guild, true);
      await message.reply(`Estrutura criada: ${count(Object.keys(result.roles).length, "cargo", "cargos")}, ${count(Object.keys(result.categories).length, "categoria", "categorias")}, ${count(Object.keys(result.textChannels).length, "canal", "canais")}.`);
      return;
    }
    if (["paineis", "panels"].includes(sub)) {
      const ticket = message.guild.channels.cache.find((channel) => channel.type === ChannelType.GuildText && channel.name.includes("abrir-ticket"));
      const verification = message.guild.channels.cache.find((channel) => channel.type === ChannelType.GuildText && channel.name.includes("verificacao"));
      if (ticket?.isTextBased()) await ticket.send(buildTicketPanel());
      if (verification?.isTextBased()) await verification.send(buildVerificationPanel());
      await message.reply("Paineis enviados.");
      return;
    }
    await message.reply("Use `mk!gerar status`.");
  }
};
