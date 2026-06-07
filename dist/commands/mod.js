"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const moderation_1 = require("../systems/moderation");
exports.command = {
    name: "mod",
    aliases: ["moderacao", "staff"],
    description: "Suite de moderacao: warn, timeout, kick, ban e avisos.",
    usage: "mk!mod warn @user motivo | timeout @user 10m motivo | kick @user | ban @user",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild || !message.member)
            return;
        const sub = args[0]?.toLowerCase();
        const member = message.mentions.members?.first();
        const user = message.mentions.users.first();
        if (!sub) {
            await message.reply("Use `mk!mod warn @user motivo`, `mk!mod warnings @user`, `mk!mod timeout @user 10m motivo`, `mk!mod kick @user`, `mk!mod ban @user`.");
            return;
        }
        if (["warn", "avisar"].includes(sub)) {
            if (!message.member.permissions.has(discord_js_1.PermissionFlagsBits.ModerateMembers))
                return;
            if (!user) {
                await message.reply("Marque um usuario.");
                return;
            }
            const reason = args.slice(2).join(" ") || "Sem motivo";
            const warning = (0, moderation_1.addWarning)(message.guild.id, user.id, message.author.id, reason);
            await message.reply(`${user} recebeu aviso \`${warning.id}\`.`);
            await (0, moderation_1.logModerationAction)(message.guild, "Aviso aplicado", message.author, user, reason);
            return;
        }
        if (["warnings", "avisos"].includes(sub)) {
            if (!user) {
                await message.reply("Marque um usuario.");
                return;
            }
            const warnings = (0, moderation_1.getWarnings)(message.guild.id, user.id);
            if (!warnings.length) {
                await message.reply(`${user} nao tem avisos.`);
                return;
            }
            await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#ffcc00").setTitle(`Avisos de ${user.username}`).setDescription(warnings.map((item) => `\`${item.id}\` - ${item.reason}`).join("\n").slice(0, 3500))] });
            return;
        }
        if (sub === "unwarn") {
            if (!user || !args[2])
                return;
            await message.reply((0, moderation_1.removeWarning)(message.guild.id, user.id, args[2]) ? "Aviso removido." : "Aviso nao encontrado.");
            return;
        }
        if (sub === "clearwarns") {
            if (!user)
                return;
            (0, moderation_1.clearWarnings)(message.guild.id, user.id);
            await message.reply(`Avisos de ${user} limpos.`);
            return;
        }
        if (["timeout", "mutar"].includes(sub)) {
            const duration = (0, moderation_1.parseDuration)(args[2]);
            if (!member || !duration) {
                await message.reply("Use `mk!mod timeout @user 10m motivo`.");
                return;
            }
            const reason = args.slice(3).join(" ") || "Sem motivo";
            await member.timeout(duration, reason);
            await message.reply(`${member} recebeu timeout.`);
            await (0, moderation_1.logModerationAction)(message.guild, "Timeout aplicado", message.author, member, reason);
            return;
        }
        if (sub === "kick") {
            if (!member || !member.kickable) {
                await message.reply("Nao consigo expulsar esse membro.");
                return;
            }
            const reason = args.slice(2).join(" ") || "Sem motivo";
            await member.kick(reason);
            await message.reply(`${member.user.tag} foi expulso.`);
            return;
        }
        if (sub === "ban") {
            if (!user) {
                await message.reply("Marque um usuario.");
                return;
            }
            const reason = args.slice(2).join(" ") || "Sem motivo";
            await message.guild.members.ban(user.id, { reason });
            await message.reply(`${user.tag} foi banido.`);
            return;
        }
        await message.reply("Subcomando invalido.");
    }
};
