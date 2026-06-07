import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, EmbedBuilder, Guild, PermissionFlagsBits, TextChannel, User } from "discord.js";
import { getGuildConfig, updateGuildConfig } from "./config";
import { sendGuildLog } from "./logs";

function ticketName(username: string) {
  return `ticket-${username}`.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 90);
}

export function buildTicketPanel() {
  const embed = new EmbedBuilder()
    .setColor(0x2cff8f)
    .setTitle("Central de atendimento")
    .setDescription("Clique no botao abaixo para abrir um ticket com a equipe.");
  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder().setCustomId("ticket:create").setLabel("Abrir ticket").setStyle(ButtonStyle.Success)
  );
  return { embeds: [embed], components: [row] };
}

function buildTicketControls() {
  return new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder().setCustomId("ticket:close").setLabel("Fechar ticket").setStyle(ButtonStyle.Danger)
  );
}

export function getTicketOwnerId(guildId: string, channelId: string) {
  const config = getGuildConfig(guildId);
  return Object.entries(config.tickets.open).find(([, openChannelId]) => openChannelId === channelId)?.[0];
}

export async function createTicketChannel(guild: Guild, user: User, reason = "Atendimento") {
  const config = getGuildConfig(guild.id);
  const existingId = config.tickets.open[user.id];
  if (existingId) {
    const existing = await guild.channels.fetch(existingId).catch(() => null);
    if (existing?.type === ChannelType.GuildText) return existing;
  }

  const overwrites = [
    { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
    { id: user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] }
  ];

  if (config.tickets.supportRoleId) {
    overwrites.push({
      id: config.tickets.supportRoleId,
      allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory]
    });
  }

  const channel = await guild.channels.create({
    name: ticketName(user.username),
    type: ChannelType.GuildText,
    parent: config.tickets.categoryId,
    topic: `ticket-owner:${user.id}`,
    permissionOverwrites: overwrites
  });

  updateGuildConfig(guild.id, (draft) => {
    draft.tickets.open[user.id] = channel.id;
  });

  await channel.send({
    content: config.tickets.supportRoleId ? `<@&${config.tickets.supportRoleId}>` : undefined,
    embeds: [new EmbedBuilder().setColor(0x2cff8f).setTitle("Ticket aberto").setDescription(`Responsavel: ${user}\nMotivo: ${reason}\nExplique o pedido com detalhes.`).setTimestamp()],
    components: [buildTicketControls()]
  });

  await sendGuildLog(guild, { title: "Ticket aberto", description: `${user.tag} abriu ${channel}.`, color: 0x2cff8f });
  return channel;
}

export async function closeTicketChannel(guild: Guild, channel: TextChannel, closedBy: User, reason = "Ticket fechado") {
  const ownerId = getTicketOwnerId(guild.id, channel.id);
  updateGuildConfig(guild.id, (draft) => {
    if (ownerId) delete draft.tickets.open[ownerId];
  });
  await sendGuildLog(guild, { title: "Ticket fechado", description: `${closedBy.tag} fechou ${channel.name}. Motivo: ${reason}`, color: 0xff4d4d });
  await channel.send("Ticket fechado. Este canal sera apagado em alguns segundos.").catch(() => undefined);
  setTimeout(() => channel.delete(reason).catch(() => undefined), 3000);
}
