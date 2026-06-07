import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { sendGuildLog } from "../systems/logs";

type SlowmodeChannel = {
  id: string;
  toString(): string;
  setRateLimitPerUser(seconds: number, reason?: string): Promise<unknown>;
};

function parseSeconds(value?: string) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return null;
  return Math.min(Math.floor(amount), 21600);
}

export const command: Command = {
  name: "slowmode",
  aliases: ["slow", "modo-lento"],
  description: "Configura o modo lento de um canal.",
  usage: "mk!slowmode [#canal] <segundos>",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageChannels],
  async execute(message, args) {
    if (!message.guild) return;
    const mentioned = message.mentions.channels.first();
    const channel = mentioned ?? message.channel;
    if (!("setRateLimitPerUser" in channel)) {
      await message.reply("Esse canal nao aceita modo lento.");
      return;
    }

    const seconds = parseSeconds(mentioned ? args[1] : args[0]);
    if (seconds === null) {
      await message.reply("Use `mk!slowmode 5` ou `mk!slowmode #canal 5`. Use `0` para desligar.");
      return;
    }

    await (channel as SlowmodeChannel).setRateLimitPerUser(seconds, `Slowmode alterado por ${message.author.tag}`);
    await message.reply(seconds === 0 ? `Modo lento desligado em ${channel}.` : `Modo lento de ${seconds}s aplicado em ${channel}.`);
    await sendGuildLog(message.guild, { title: "Slowmode alterado", description: `${message.author.tag} definiu ${seconds}s em ${channel}.`, color: 0x7b2cff });
  }
};
