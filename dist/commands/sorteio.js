"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
function parseMinutes(value) {
    const minutes = Number(value);
    if (!Number.isFinite(minutes) || minutes <= 0)
        return null;
    return Math.min(Math.floor(minutes), 1440);
}
exports.command = {
    name: "sorteio",
    aliases: ["giveaway"],
    description: "Cria um sorteio simples por reacao.",
    usage: "mk!sorteio <minutos> <premio>",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageMessages],
    async execute(message, args) {
        const minutes = parseMinutes(args[0]);
        const prize = args.slice(1).join(" ").trim();
        if (!minutes || !prize) {
            await message.reply("Use `mk!sorteio 10 Nitro`.");
            return;
        }
        if (!message.channel.isTextBased() || !("send" in message.channel)) {
            await message.reply("Nao consigo criar sorteio nesse canal.");
            return;
        }
        const channel = message.channel;
        const endsAt = Math.floor((Date.now() + minutes * 60 * 1000) / 1000);
        const embed = new discord_js_1.EmbedBuilder()
            .setColor("#7b2cff")
            .setTitle("Sorteio")
            .setDescription(`Premio: **${prize.slice(0, 500)}**\nReaja com \uD83C\uDF89 para participar.\nTermina <t:${endsAt}:R>.`)
            .setFooter({ text: `Criado por ${message.author.tag}` })
            .setTimestamp();
        const giveaway = await channel.send({ embeds: [embed] });
        await giveaway.react("\uD83C\uDF89");
        await message.reply("Sorteio criado.");
        setTimeout(async () => {
            const fresh = await giveaway.fetch().catch(() => null);
            const reaction = fresh?.reactions.cache.get("\uD83C\uDF89");
            const users = reaction ? await reaction.users.fetch().catch(() => null) : null;
            const candidates = users?.filter((user) => !user.bot).map((user) => user) ?? [];
            if (!candidates.length) {
                await channel.send(`Sorteio de **${prize.slice(0, 500)}** encerrado sem participantes.`).catch(() => undefined);
                return;
            }
            const winner = candidates[Math.floor(Math.random() * candidates.length)];
            await channel.send(`Sorteio encerrado. Premio **${prize.slice(0, 500)}** para ${winner}.`).catch(() => undefined);
        }, minutes * 60 * 1000);
    }
};
