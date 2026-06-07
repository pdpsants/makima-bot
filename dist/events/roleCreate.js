"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "roleCreate",
    async execute(_client, role) {
        await (0, logs_1.sendGuildLog)(role.guild, {
            title: "Cargo criado",
            description: `${role} (${role.name})\nID: ${role.id}`,
            color: 0x57f287
        });
    }
};
