"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const addActions = ["dar", "add", "adicionar", "setar", "colocar"];
const removeActions = ["remover", "remove", "tirar", "retirar"];
async function findMember(messageGuild, raw) {
    const cleanId = raw?.replace(/[<@!>]/g, "");
    return cleanId ? await messageGuild.members.fetch(cleanId).catch(() => null) : null;
}
function findRole(messageGuild, raw) {
    const cleanId = raw?.replace(/[<@&>]/g, "");
    if (!cleanId)
        return null;
    return messageGuild.roles.cache.get(cleanId) ?? messageGuild.roles.cache.find((role) => role.name.toLowerCase() === raw?.toLowerCase()) ?? null;
}
async function validateRoleControl(actor, role) {
    const guild = actor.guild;
    const botMember = guild.members.me ?? await guild.members.fetchMe().catch(() => null);
    if (role.id === guild.id)
        return "Nao da para gerenciar o cargo @everyone.";
    if (role.managed)
        return "Esse cargo e gerenciado por uma integracao/bot e nao pode ser alterado manualmente.";
    if (!botMember)
        return "Nao consegui conferir minhas permissoes de cargo.";
    if (role.position >= botMember.roles.highest.position)
        return "Meu cargo precisa ficar acima desse cargo na hierarquia.";
    if (actor.id !== guild.ownerId && role.position >= actor.roles.highest.position)
        return "Seu maior cargo precisa ficar acima desse cargo para voce gerenciar ele.";
    return null;
}
function roleEmbed(title, member, role, moderator, color) {
    return new discord_js_1.EmbedBuilder()
        .setColor(color)
        .setTitle(title)
        .addFields({ name: "Membro", value: `${member.user.tag} (${member.id})`, inline: false }, { name: "Cargo", value: `${role} (${role.id})`, inline: false }, { name: "Staff", value: moderator, inline: false })
        .setTimestamp();
}
exports.command = {
    name: "cargo",
    aliases: ["role", "cargos", "gerenciarcargo"],
    description: "Da ou remove cargo de um membro.",
    usage: "mk!cargo dar @membro @cargo | mk!cargo remover @membro @cargo",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageRoles],
    async execute(message, args) {
        if (!message.guild || !message.member)
            return;
        const action = args[0]?.toLowerCase();
        const isAdd = action ? addActions.includes(action) : false;
        const isRemove = action ? removeActions.includes(action) : false;
        if (!isAdd && !isRemove) {
            await message.reply("Use `mk!cargo dar @membro @cargo` ou `mk!cargo remover @membro @cargo`.");
            return;
        }
        const target = message.mentions.members?.first() ?? await findMember(message.guild, args[1]);
        const role = message.mentions.roles.first() ?? findRole(message.guild, args[2]);
        if (!target || !role) {
            await message.reply("Marque o membro e o cargo. Exemplo: `mk!cargo dar @membro @cargo`.");
            return;
        }
        const validationError = await validateRoleControl(message.member, role);
        if (validationError) {
            await message.reply(validationError);
            return;
        }
        const reason = args.slice(3).join(" ") || `${isAdd ? "Cargo adicionado" : "Cargo removido"} por ${message.author.tag}`;
        if (isAdd) {
            if (target.roles.cache.has(role.id)) {
                await message.reply(`${target} ja possui o cargo ${role}.`);
                return;
            }
            await target.roles.add(role, reason);
            await message.reply({ embeds: [roleEmbed("Cargo adicionado", target, role, message.author.tag, 0x57f287)] });
            return;
        }
        if (!target.roles.cache.has(role.id)) {
            await message.reply(`${target} nao possui o cargo ${role}.`);
            return;
        }
        await target.roles.remove(role, reason);
        await message.reply({ embeds: [roleEmbed("Cargo removido", target, role, message.author.tag, 0xed4245)] });
    }
};
