async function drawText(name) {
  const pack = game.packs.get("mausritter.tables");
  const tables = pack ? await pack.getDocuments() : [];
  const table = tables.find((t) => t.name === name);
  if (!table) {
    ui.notifications.warn(`Tabela ${name} não encontrada.`);
    return "";
  }
  const rolled = await table.roll();
  return rolled.results[0]?.name || rolled.results[0]?.description || "";
}

const appearance = await drawText("Ratos NPC - Aparência");
const birthsign = await drawText("Ratos NPC - Signo e Disposição");
const quirk = await drawText("Ratos NPC - Peculiaridade");
const social = await drawText("Ratos NPC - Posição Social e Pagamento por Serviço");
const wants = await drawText("Ratos NPC - Desejos");
const relationship = await drawText("Ratos NPC - Relação");
const birthname = await drawText("Nomes de Rato - Primeiro Nome");
const matriname = await drawText("Nomes de Rato - Nome Materno");
const dexterity = (await new foundry.dice.Roll("2d6").evaluate()).total;
const strength = (await new foundry.dice.Roll("2d6").evaluate()).total;
const will = (await new foundry.dice.Roll("2d6").evaluate()).total;
const health = (await new foundry.dice.Roll("1d6").evaluate()).total;
const notes = `<p><b>Posição social e pagamento por serviço:</b> ${social}</p>
<p><b>Aparência:</b> ${appearance}</p>
<p><b>Peculiaridade:</b> ${quirk}</p>
<p><b>Deseja:</b> ${wants}</p>
<p><b>Relação:</b> ${relationship}</p>`;
const npc = await Actor.create({
  name: `${birthname} ${matriname}`,
  type: "hireling",
  system: {
    description: { disposition: birthsign },
    notes,
    stats: {
      dexterity: { max: dexterity, value: dexterity },
      strength: { max: strength, value: strength },
      will: { max: will, value: will }
    },
    health: { max: health, value: health }
  }
});
await npc.sheet.render(true);
