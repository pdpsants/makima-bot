"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "guildMemberUpdate",
    async execute(_client, oldMember, newMember) {
        if (oldMember.nickname !== newMember.nickname) {
            await (0, logs_1.sendGuildLog)(newMember.guild, {
                title: "Apelido alterado",
                description: `${newMember.user.tag} (${newMember.id})\nAntes: ${oldMember.nickname ?? oldMember.user.username}\nDepois: ${newMember.nickname ?? newMember.user.username}`,
                color: 0xffcc00
            });
        }
        const addedRoles = newMember.roles.cache.filter((role) => !oldMember.roles.cache.has(role.id));
        const removedRoles = oldMember.roles.cache.filter((role) => !newMember.roles.cache.has(role.id));
        if (addedRoles.size) {
            await (0, logs_1.sendGuildLog)(newMember.guild, {
                title: "Cargo adicionado ao membro",
                description: `${newMember.user.tag} (${newMember.id}) recebeu: ${addedRoles.map((role) => `${role.name} (${role.id})`).join(", ")}`,
                color: 0x57f287
            });
        }
        if (removedRoles.size) {
            await (0, logs_1.sendGuildLog)(newMember.guild, {
                title: "Cargo removido do membro",
                description: `${newMember.user.tag} (${newMember.id}) perdeu: ${removedRoles.map((role) => `${role.name} (${role.id})`).join(", ")}`,
                color: 0xed4245
            });
        }
    }
};
