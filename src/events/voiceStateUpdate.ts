import { BotEvent } from "../structs/types/events";
import { updateCounters } from "../systems/counters";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"voiceStateUpdate"> = {
  name: "voiceStateUpdate",
  async execute(_client, oldState, newState) {
    await updateCounters(newState.guild);
    if (oldState.channelId === newState.channelId) return;
    const user = newState.member?.user ?? oldState.member?.user;
    if (!user || user.bot) return;
    if (!oldState.channel && newState.channel) await sendGuildLog(newState.guild, { title: "Entrou em call", description: `${user.tag} entrou em ${newState.channel}.`, color: 0x2cff8f });
    else if (oldState.channel && !newState.channel) await sendGuildLog(newState.guild, { title: "Saiu da call", description: `${user.tag} saiu de ${oldState.channel}.`, color: 0xff4d4d });
    else if (oldState.channel && newState.channel) await sendGuildLog(newState.guild, { title: "Mudou de call", description: `${user.tag} foi de ${oldState.channel} para ${newState.channel}.`, color: 0x7b2cff });
  }
};
