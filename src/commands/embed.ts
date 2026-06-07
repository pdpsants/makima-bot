import { APIEmbedField, ChannelType, EmbedBuilder, PermissionFlagsBits, TextChannel } from "discord.js";
import { Command } from "../structs/types/commands";
import { buildTicketPanel } from "../systems/tickets";
import { buildVerificationPanel } from "../systems/verification";

type Template = { title: string; description: string; color: `#${string}`; fields?: APIEmbedField[] };
const templates: Record<string, Template> = {
  regras: { title: "Regras do Servidor", color: "#7b2cff", description: "Leia e siga as regras para manter a comunidade organizada.", fields: [{ name: "Respeito", value: "Sem ofensas, preconceito, spam ou golpes." }, { name: "Suporte", value: "Abra ticket para falar com a equipe." }] },
  loja: { title: "Loja Oficial", color: "#2cff8f", description: "Confira produtos, planos e servicos disponiveis. Abra ticket para comprar." },
  pagamentos: { title: "Pagamentos", color: "#f2c94c", description: "Envie comprovantes apenas em ticket. Aguarde confirmacao da equipe." },
  feedbacks: { title: "Feedbacks", color: "#ffd166", description: "Deixe sua avaliacao apos comprar ou receber atendimento." },
  suporte: { title: "Suporte", color: "#2cff8f", description: "Clique para abrir ticket e receber atendimento." },
  verificacao: { title: "Verificacao", color: "#7b2cff", description: "Clique no botao para liberar acesso ao servidor." },
  boasvindas: { title: "Bem-vindo(a)", color: "#2cff8f", description: "Leia as regras, verifique-se e aproveite o servidor." },
  staff: { title: "Painel da Staff", color: "#ff4d4d", description: "Canal interno para organizacao da equipe." }
};

function build(template: Template) {
  const embed = new EmbedBuilder().setColor(template.color).setTitle(template.title).setDescription(template.description).setTimestamp();
  if (template.fields) embed.addFields(template.fields);
  return embed;
}

function parseColor(value: string | undefined): `#${string}` {
  return value && /^#[0-9a-f]{6}$/i.test(value) ? value as `#${string}` : "#7b2cff";
}

async function resolveChannel(message: Parameters<Command["execute"]>[0], arg?: string) {
  if (!message.guild) return null;
  const mentioned = message.mentions.channels.first();
  if (mentioned?.type === ChannelType.GuildText) return mentioned;
  if (arg) {
    const fetched = await message.guild.channels.fetch(arg.replace(/[<#>]/g, "")).catch(() => null);
    if (fetched?.type === ChannelType.GuildText) return fetched;
  }
  return message.channel.type === ChannelType.GuildText ? message.channel : null;
}

export const command: Command = {
  name: "embed",
  aliases: ["embeds", "painelmsg"],
  description: "Gera embeds profissionais para canais.",
  usage: "mk!embed criar #canal | Titulo | Descricao | #7b2cff | Rodape",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageMessages],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "ajuda";
    if (sub === "ajuda") {
      await message.reply("`mk!embed criar #canal | Titulo | Descricao | #7b2cff | Rodape`\n`mk!embed modelo regras #canal`\n`mk!embed modelos`\n`mk!embed canais`");
      return;
    }
    if (sub === "modelos") {
      await message.reply(Object.keys(templates).map((item) => `\`${item}\``).join(", "));
      return;
    }
    if (sub === "criar") {
      const channel = await resolveChannel(message, args[1]);
      if (!channel) return;
      const raw = args.slice(1).join(" ").replace(`<#${channel.id}>`, "").replace(channel.id, "").trim();
      const [title, description, color, footer] = raw.split("|").map((item) => item.trim());
      if (!title || !description) { await message.reply("Use `mk!embed criar #canal | Titulo | Descricao | #7b2cff | Rodape`."); return; }
      const embed = new EmbedBuilder().setColor(parseColor(color)).setTitle(title).setDescription(description.replace(/\\n/g, "\n")).setTimestamp();
      if (footer) embed.setFooter({ text: footer });
      await channel.send({ embeds: [embed] });
      await message.reply(`Embed enviado em ${channel}.`);
      return;
    }
    if (sub === "modelo") {
      const model = args[1]?.toLowerCase() ?? "";
      const channel = await resolveChannel(message, args[2]);
      if (!templates[model] || !channel) { await message.reply("Modelo ou canal invalido."); return; }
      if (model === "suporte") await channel.send(buildTicketPanel());
      else if (model === "verificacao") await channel.send(buildVerificationPanel());
      else await channel.send({ embeds: [build(templates[model])] });
      await message.reply(`Modelo enviado em ${channel}.`);
      return;
    }
    if (sub === "canais") {
      const channels = [...message.guild.channels.cache.values()].filter((channel): channel is TextChannel => channel.type === ChannelType.GuildText);
      const sent: string[] = [];
      for (const [model, template] of Object.entries(templates)) {
        const channel = channels.find((item) => item.name.includes(model) || (model === "loja" && item.name.includes("produtos")));
        if (!channel) continue;
        await channel.send({ embeds: [build(template)] }).catch(() => undefined);
        sent.push(`${model} -> ${channel}`);
      }
      await message.reply(sent.length ? `Embeds enviados:\n${sent.join("\n")}` : "Nao encontrei canais compativeis.");
    }
  }
};
