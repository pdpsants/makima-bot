import { Client, ClientEvents, Collection, GatewayIntentBits, Partials } from "discord.js";
import dotenv from "dotenv";
import { Command } from "./types/commands";

dotenv.config();

export class ExtendedClient extends Client {
  public commands: Collection<string, Command> = new Collection();
  public loadedEvents: Array<{ name: keyof ClientEvents; listener: (...args: unknown[]) => void }> = [];

  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.GuildMessageReactions
      ],
      partials: [
        Partials.Channel,
        Partials.GuildMember,
        Partials.Message,
        Partials.Reaction,
        Partials.User
      ]
    });
  }

  public start() {
    const token = process.env.BOT_TOKEN;

    if (!token) {
      console.log("[ERRO] BOT_TOKEN nao encontrado no .env");
      return;
    }

    this.login(token);
  }
}
