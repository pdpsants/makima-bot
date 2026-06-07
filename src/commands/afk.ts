import { Command } from "../structs/types/commands";
import { updateGuildConfig } from "../systems/config";

export const command: Command = {
  name: "afk",
  aliases: ["ausente"],
  description: "Marca voce como AFK e avisa quem te mencionar.",
  usage: "mk!afk [motivo]",
  guildOnly: true,
  async execute(message, args) {
    if (!message.guild) return;
    const reason = (args.join(" ") || "Ausente").slice(0, 180);
    updateGuildConfig(message.guild.id, (draft) => {
      draft.afk.users[message.author.id] = { reason, since: Date.now() };
    });
    await message.reply(`AFK ativado: ${reason}`);
  }
};
