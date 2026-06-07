"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
const tickets_1 = require("../systems/tickets");
function money(value) { return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
exports.command = {
    name: "loja",
    aliases: ["shop", "store"],
    description: "Lista produtos, cadastra itens e abre pedidos por ticket.",
    usage: "mk!loja | add Nome | 99.90 | descricao | comprar <id>",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase();
        const config = (0, config_1.getGuildConfig)(message.guild.id);
        if (!sub || sub === "listar") {
            const products = config.shop.products.filter((item) => item.active);
            if (!products.length) {
                await message.reply("A loja ainda nao tem produtos.");
                return;
            }
            await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#2cff8f").setTitle("Loja").addFields(products.slice(0, 20).map((item) => ({ name: `${item.name} | ${money(item.price)}`, value: `ID: \`${item.id}\`\n${item.description}` })))] });
            return;
        }
        if (sub === "add") {
            const [name, priceRaw, description] = args.slice(1).join(" ").split("|").map((item) => item.trim());
            const price = Number(priceRaw?.replace(",", "."));
            if (!name || Number.isNaN(price)) {
                await message.reply("Use `mk!loja add Nome | 99.90 | descricao`.");
                return;
            }
            const product = { id: (0, config_1.createId)("prod"), name, price, description: description || "Sem descricao.", active: true, createdAt: Date.now() };
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.shop.products.push(product); });
            await message.reply(`Produto cadastrado: \`${product.id}\`.`);
            return;
        }
        if (sub === "comprar") {
            const product = config.shop.products.find((item) => item.id === args[1] && item.active);
            if (!product) {
                await message.reply("Produto nao encontrado.");
                return;
            }
            const channel = await (0, tickets_1.createTicketChannel)(message.guild, message.author, `Compra: ${product.name} (${money(product.price)})`);
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.shop.orders.push({ id: (0, config_1.createId)("ped"), productId: product.id, userId: message.author.id, channelId: channel.id, createdAt: Date.now() }); });
            await message.reply(`Pedido aberto em ${channel}.`);
            return;
        }
        await message.reply("Use `mk!loja`, `mk!loja add ...` ou `mk!loja comprar <id>`.");
    }
};
