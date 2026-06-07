"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "messageDelete",
    async execute(_client, message) {
        if (!message.guild || message.author?.bot)
            return;
        await (0, logs_1.sendGuildLog)(message.guild, {
            title: "Mensagem apagada",
            description: `Canal: ${message.channel}\nAutor: ${message.author?.tag ?? "desconhecido"}\nConteudo: ${(0, logs_1.limitText)(message.content || "Sem conteudo")}`,
            color: 0xffcc00
        });
    }
};
