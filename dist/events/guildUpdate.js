"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "guildUpdate",
    async execute(_client, oldGuild, newGuild) {
        const changes = [];
        if (oldGuild.name !== newGuild.name)
            changes.push(`Nome: ${oldGuild.name} -> ${newGuild.name}`);
        if (oldGuild.icon !== newGuild.icon)
            changes.push("Icone do servidor alterado.");
        if (oldGuild.verificationLevel !== newGuild.verificationLevel)
            changes.push(`Verificacao: ${oldGuild.verificationLevel} -> ${newGuild.verificationLevel}`);
        if (!changes.length)
            return;
        await (0, logs_1.sendGuildLog)(newGuild, {
            title: "Servidor atualizado",
            description: changes.join("\n"),
            color: 0xffcc00
        });
    }
};
