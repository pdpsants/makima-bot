"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "roleDelete",
    async execute(_client, role) {
        await (0, logs_1.sendGuildLog)(role.guild, {
            title: "Cargo deletado",
            description: `Nome: ${role.name}\nID: ${role.id}`,
            color: 0xed4245
        });
    }
};
