"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "messageUpdate",
    async execute(_client, oldMessage, newMessage) {
        if (!newMessage.guild || newMessage.author?.bot)
            return;
        if (!oldMessage.content || !newMessage.content || oldMessage.content === newMessage.content)
            return;
        await (0, logs_1.sendGuildLog)(newMessage.guild, {
            title: "Mensagem editada",
            description: `Canal: ${newMessage.channel}\nAutor: ${newMessage.author?.tag ?? "desconhecido"}`,
            color: 0xffcc00,
            fields: [
                { name: "Antes", value: (0, logs_1.limitText)(oldMessage.content) },
                { name: "Depois", value: (0, logs_1.limitText)(newMessage.content) }
            ]
        });
    }
};
