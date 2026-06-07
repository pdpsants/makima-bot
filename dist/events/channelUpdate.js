"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "channelUpdate",
    async execute(_client, oldChannel, newChannel) {
        if (!("guild" in newChannel))
            return;
        const changes = [];
        if ("name" in oldChannel && "name" in newChannel && oldChannel.name !== newChannel.name) {
            changes.push(`Nome: ${oldChannel.name} -> ${newChannel.name}`);
        }
        if ("parentId" in oldChannel && "parentId" in newChannel && oldChannel.parentId !== newChannel.parentId) {
            changes.push(`Categoria alterada: ${oldChannel.parentId ?? "nenhuma"} -> ${newChannel.parentId ?? "nenhuma"}`);
        }
        if (!changes.length)
            return;
        await (0, logs_1.sendGuildLog)(newChannel.guild, {
            title: "Canal atualizado",
            description: `Canal: ${newChannel}\n${changes.join("\n")}`,
            color: 0xffcc00
        });
    }
};
