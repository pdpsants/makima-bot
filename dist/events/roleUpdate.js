"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "roleUpdate",
    async execute(_client, oldRole, newRole) {
        const changes = [];
        if (oldRole.name !== newRole.name)
            changes.push(`Nome: ${oldRole.name} -> ${newRole.name}`);
        if (oldRole.hexColor !== newRole.hexColor)
            changes.push(`Cor: ${oldRole.hexColor} -> ${newRole.hexColor}`);
        if (oldRole.mentionable !== newRole.mentionable)
            changes.push(`Mencionavel: ${oldRole.mentionable ? "sim" : "nao"} -> ${newRole.mentionable ? "sim" : "nao"}`);
        if (!changes.length)
            return;
        await (0, logs_1.sendGuildLog)(newRole.guild, {
            title: "Cargo atualizado",
            description: `${newRole}\n${changes.join("\n")}`,
            color: 0xffcc00
        });
    }
};
