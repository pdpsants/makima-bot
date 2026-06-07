import { EmbedBuilder, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig, updateGuildConfig } from "../systems/config";

function toggle(value: string | undefined) {
  if (["on", "ativar", "ligar"].includes(value?.toLowerCase() ?? "")) return true;
  if (["off", "desativar", "desligar"].includes(value?.toLowerCase() ?? "")) return false;
  return null;
}

export const command: Command = {
  name: "automod",
  aliases: ["auto"],
  description: "Configura moderacao automatica.",
  usage: "mk!automod on | links on | palavra add termo | status",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageGuild],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    const direct = toggle(sub);
    if (direct !== null) {
      updateGuildConfig(message.guild.id, (draft) => { draft.automod.enabled = direct; });
      await message.reply(`Automod ${direct ? "ativado" : "desativado"}.`);
      return;
    }
    if (sub === "status") {
      const config = getGuildConfig(message.guild.id).automod;
      await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle("Automod").addFields(
        { name: "Estado", value: config.enabled ? "Ativo" : "Off", inline: true },
        { name: "Links", value: config.blockLinks ? "Bloqueia" : "Permite", inline: true },
        { name: "Convites", value: config.blockInvites ? "Bloqueia" : "Permite", inline: true },
        { name: "Palavras", value: config.bannedWords.length ? config.bannedWords.join(", ") : "Nenhuma" }
      )] });
      return;
    }
    if (["links", "convites"].includes(sub)) {
      const next = toggle(args[1]);
      if (next === null) return;
      updateGuildConfig(message.guild.id, (draft) => {
        if (sub === "links") draft.automod.blockLinks = next;
        if (sub === "convites") draft.automod.blockInvites = next;
      });
      await message.reply(`${sub} ${next ? "bloqueado" : "liberado"}.`);
      return;
    }
    if (sub === "palavra") {
      const action = args[1]?.toLowerCase();
      const word = args.slice(2).join(" ").trim().toLowerCase();
      if (!word || !["add", "remove"].includes(action ?? "")) {
        await message.reply("Use `mk!automod palavra add termo` ou `mk!automod palavra remove termo`.");
        return;
      }
      updateGuildConfig(message.guild.id, (draft) => {
        if (action === "add" && !draft.automod.bannedWords.includes(word)) draft.automod.bannedWords.push(word);
        if (action === "remove") draft.automod.bannedWords = draft.automod.bannedWords.filter((item) => item !== word);
      });
      await message.reply("Lista de palavras atualizada.");
    }
  }
};
