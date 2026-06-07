"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCommands = loadCommands;
exports.unloadEvents = unloadEvents;
exports.loadEvents = loadEvents;
exports.reloadCommands = reloadCommands;
exports.reloadEvents = reloadEvents;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function listCodeFiles(folder) {
    if (!fs_1.default.existsSync(folder))
        return [];
    return fs_1.default
        .readdirSync(folder)
        .filter((file) => file.endsWith(".ts") || file.endsWith(".js"));
}
function clearHotReloadCache() {
    const roots = [
        path_1.default.resolve(__dirname, "..", "commands"),
        path_1.default.resolve(__dirname, "..", "events"),
        path_1.default.resolve(__dirname, "..", "systems")
    ];
    for (const cachedPath of Object.keys(require.cache)) {
        if (roots.some((root) => cachedPath.startsWith(root))) {
            delete require.cache[cachedPath];
        }
    }
}
function loadFreshModule(filePath) {
    const resolved = require.resolve(filePath);
    delete require.cache[resolved];
    return require(resolved);
}
async function loadCommands(client, fresh = false) {
    if (fresh)
        clearHotReloadCache();
    client.commands.clear();
    const commandsPath = path_1.default.join(__dirname, "..", "commands");
    const commandFiles = listCodeFiles(commandsPath);
    let commands = 0;
    let aliases = 0;
    for (const file of commandFiles) {
        const filePath = path_1.default.join(commandsPath, file);
        const commandModule = loadFreshModule(filePath);
        const command = commandModule.command;
        if (!command?.name)
            continue;
        client.commands.set(command.name, command);
        commands += 1;
        for (const alias of command.aliases ?? []) {
            client.commands.set(alias, command);
            aliases += 1;
        }
        console.log(`[OK] Comando carregado: ${command.name}`);
    }
    return { commands, aliases };
}
function unloadEvents(client) {
    for (const loaded of client.loadedEvents) {
        client.off(String(loaded.name), loaded.listener);
    }
    client.loadedEvents = [];
}
async function loadEvents(client, options = {}) {
    if (options.fresh)
        clearHotReloadCache();
    unloadEvents(client);
    const eventsPath = path_1.default.join(__dirname, "..", "events");
    const eventFiles = listCodeFiles(eventsPath);
    let events = 0;
    for (const file of eventFiles) {
        const filePath = path_1.default.join(eventsPath, file);
        const eventModule = loadFreshModule(filePath);
        const event = eventModule.event;
        if (!event?.name)
            continue;
        if (options.includeReady === false && event.name === "ready")
            continue;
        const execute = event.execute;
        const listener = (...args) => execute(client, ...args);
        if (event.once) {
            client.once(event.name, listener);
        }
        else {
            client.on(event.name, listener);
        }
        client.loadedEvents.push({ name: event.name, listener });
        events += 1;
        console.log(`[OK] Evento carregado: ${String(event.name)}`);
    }
    return { events };
}
async function reloadCommands(client) {
    return loadCommands(client, true);
}
async function reloadEvents(client) {
    return loadEvents(client, { fresh: true, includeReady: false });
}
