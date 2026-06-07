"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "threadUpdate",
    async execute(_client, oldThread, newThread) {
        const changes = [];
        if (oldThread.name !== newThread.name)
            changes.push(`Nome: ${oldThread.name} -> ${newThread.name}`);
        if (oldThread.archived !== newThread.archived)
            changes.push(`Arquivado: ${oldThread.archived ? "sim" : "nao"} -> ${newThread.archived ? "sim" : "nao"}`);
        if (oldThread.locked !== newThread.locked)
            changes.push(`Bloqueado: ${oldThread.locked ? "sim" : "nao"} -> ${newThread.locked ? "sim" : "nao"}`);
        if (!changes.length)
            return;
        await (0, logs_1.sendGuildLog)(newThread.guild, {
            title: "Topico atualizado",
            description: `Topico: ${newThread}\n${changes.join("\n")}`,
            color: 0xffcc00
        });
    }
};
