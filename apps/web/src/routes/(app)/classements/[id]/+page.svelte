<script lang="ts">
import { error } from "@sveltejs/kit";
import { page } from "$app/state";
import Button from "#lib/components/atoms/Button.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import DataTable from "#lib/components/molecules/DataTable.svelte";
import ListRow from "#lib/components/molecules/ListRow.svelte";
import PageHeader from "#lib/components/organisms/PageHeader.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";

type Entry = { name: string; score: string; delta: string; status: string; tone: "normal" | "caution" | "high" };

type Ranking = {
  name: string;
  period: string;
  owner: string;
  frequency: string;
  status: string;
  tone: "normal" | "caution";
  risk: { label: string; value: string; chip: string; tone: "normal" | "caution" | "high" }[];
  entries: Entry[];
  nextSteps: string[];
  notes: { title: string; detail: string }[];
};

const rankings: Record<string, Ranking> = {
  mensuel: {
    name: "Classement mensuel",
    period: "Décembre 2026",
    owner: "L. Fabre",
    frequency: "Mensuel",
    status: "PRÊT",
    tone: "normal",
    risk: [
      { label: "Écart de score maximal", value: "18 pts", chip: "ÉLEVÉ", tone: "high" },
      { label: "Entrées incomplètes", value: "1 / 12", chip: "ATTENTION", tone: "caution" },
      { label: "Fraîcheur des données", value: "2 j", chip: "NORMAL", tone: "normal" },
    ],
    entries: [
      { name: "Equipe A", score: "1 245", delta: "+32", status: "NORMAL", tone: "normal" },
      { name: "Equipe B", score: "1 198", delta: "-18", status: "ÉLEVÉ", tone: "high" },
      { name: "Equipe C", score: "1 172", delta: "+04", status: "NORMAL", tone: "normal" },
      { name: "Equipe D", score: "1 150", delta: "-06", status: "ATTENTION", tone: "caution" },
    ],
    nextSteps: ["PLANIFIER UNE REVUE", "PRÉPARER LES CORRECTIONS"],
    notes: [
      { title: "Écart confirmé", detail: "L'écart de l'Equipe B est confirmé sur 2 semaines." },
      { title: "Saisie à compléter", detail: "L'Equipe D attend un résultat de report." },
    ],
  },
  "ligue-regionale": {
    name: "Ligue régionale",
    period: "Saison 2026-2027",
    owner: "Équipe support",
    frequency: "Hebdomadaire",
    status: "À RELIRE",
    tone: "caution",
    risk: [
      { label: "Entrées incomplètes", value: "3 / 8", chip: "ÉLEVÉ", tone: "high" },
      { label: "Écart de score maximal", value: "11 pts", chip: "ATTENTION", tone: "caution" },
      { label: "Fraîcheur des données", value: "5 j", chip: "ATTENTION", tone: "caution" },
    ],
    entries: [
      { name: "Club Nord", score: "986", delta: "+11", status: "ATTENTION", tone: "caution" },
      { name: "Club Sud", score: "954", delta: "-11", status: "ÉLEVÉ", tone: "high" },
      { name: "Club Est", score: "940", delta: "+02", status: "NORMAL", tone: "normal" },
      { name: "Club Ouest", score: "902", delta: "+07", status: "NORMAL", tone: "normal" },
    ],
    nextSteps: ["COMPLÉTER LES DONNÉES", "GÉNÉRER UN RAPPORT"],
    notes: [
      { title: "Données en attente", detail: "3 clubs n'ont pas transmis leurs résultats." },
    ],
  },
  "coupe-printemps": {
    name: "Coupe de printemps",
    period: "Mars 2026",
    owner: "L. Fabre",
    frequency: "Ponctuel",
    status: "PRÊT",
    tone: "normal",
    risk: [
      { label: "Écart de score maximal", value: "7 pts", chip: "ATTENTION", tone: "caution" },
      { label: "Entrées incomplètes", value: "0 / 21", chip: "NORMAL", tone: "normal" },
      { label: "Fraîcheur des données", value: "1 j", chip: "NORMAL", tone: "normal" },
    ],
    entries: [
      { name: "Joueur 01", score: "1 512", delta: "+14", status: "NORMAL", tone: "normal" },
      { name: "Joueur 02", score: "1 498", delta: "-07", status: "ATTENTION", tone: "caution" },
      { name: "Joueur 03", score: "1 477", delta: "+21", status: "NORMAL", tone: "normal" },
      { name: "Joueur 04", score: "1 465", delta: "+02", status: "NORMAL", tone: "normal" },
    ],
    nextSteps: ["VALIDER LE CLASSEMENT", "EXPORTER LES DONNÉES"],
    notes: [
      { title: "Anomalie résolue", detail: "L'anomalie de classement a été corrigée." },
    ],
  },
  t3: {
    name: "Rapport T3",
    period: "Juillet – Septembre 2026",
    owner: "Direction",
    frequency: "Trimestriel",
    status: "À RELIRE",
    tone: "caution",
    risk: [
      { label: "Sections à relire", value: "2", chip: "ATTENTION", tone: "caution" },
      { label: "Sources manquantes", value: "1", chip: "ATTENTION", tone: "caution" },
      { label: "Fraîcheur des données", value: "9 j", chip: "ÉLEVÉ", tone: "high" },
    ],
    entries: [
      { name: "Section ventes", score: "88 %", delta: "+05", status: "NORMAL", tone: "normal" },
      { name: "Section opérations", score: "76 %", delta: "-09", status: "ATTENTION", tone: "caution" },
      { name: "Section support", score: "71 %", delta: "-12", status: "ÉLEVÉ", tone: "high" },
    ],
    nextSteps: ["COMPLÉTER LES SOURCES", "PLANIFIER UNE REVUE"],
    notes: [
      { title: "Source manquante", detail: "Le rapport logistique du mois d'août manque." },
    ],
  },
  hebdo: {
    name: "Classement hebdo",
    period: "Semaine 49",
    owner: "L. Fabre",
    frequency: "Hebdomadaire",
    status: "PRÊT",
    tone: "normal",
    risk: [
      { label: "Écart de score maximal", value: "5 pts", chip: "NORMAL", tone: "normal" },
      { label: "Entrées incomplètes", value: "0 / 9", chip: "NORMAL", tone: "normal" },
      { label: "Fraîcheur des données", value: "1 j", chip: "NORMAL", tone: "normal" },
    ],
    entries: [
      { name: "Groupe 1", score: "640", delta: "+08", status: "NORMAL", tone: "normal" },
      { name: "Groupe 2", score: "622", delta: "+01", status: "NORMAL", tone: "normal" },
      { name: "Groupe 3", score: "610", delta: "-05", status: "NORMAL", tone: "normal" },
    ],
    nextSteps: ["PUBLIER LE CLASSEMENT", "EXPORTER LES DONNÉES"],
    notes: [
      { title: "Publication prête", detail: "Aucun blocage détecté cette semaine." },
    ],
  },
};

const id = page.params.id ?? "";
const ranking = id in rankings ? rankings[id] : undefined;

if (!ranking) {
  error(404, "Classement introuvable");
}
</script>

<svelte:head>
  <title>{ranking.name} — Ranked-Bolt</title>
</svelte:head>

<PageHeader eyebrow="FICHE CLASSEMENT" title={ranking.name} description={`Période : ${ranking.period}`}>
  {#snippet actions()}
    <StatusChip tone={ranking.tone}>{ranking.status}</StatusChip>
    <StatusChip tone="neutral">DONNÉES DE DÉMONSTRATION</StatusChip>
  {/snippet}
</PageHeader>

<div class="detail-grid">
  <Panel title="Profil" tone="ink">
    <ul class="profile">
      <li><ListRow title="Période" detail={ranking.period} /></li>
      <li><ListRow title="Responsable" detail={ranking.owner} /></li>
      <li><ListRow title="Fréquence" detail={ranking.frequency} /></li>
      <li><ListRow title="Entrées" detail="{ranking.entries.length} suivies" /></li>
    </ul>
  </Panel>

  <div class="center">
    <Panel title="Aperçu du risque" tone="accent">
      <ul class="risk">
        {#each ranking.risk as item (item.label)}
          <li class="risk-row">
            <span class="risk-label">{item.label}</span>
            <span class="risk-value">{item.value}</span>
            <StatusChip tone={item.tone}>{item.chip}</StatusChip>
          </li>
        {/each}
      </ul>
    </Panel>

    <Panel title="Entrées et écarts" count={ranking.entries.length}>
      <DataTable columns={["Entrée", "Score", "Variation", "Statut"]} items={ranking.entries}>
        {#snippet row(entry: Entry)}
          <td class="cell-name">{entry.name}</td>
          <td>{entry.score}</td>
          <td class="cell-delta">{entry.delta}</td>
          <td><StatusChip tone={entry.tone}>{entry.status}</StatusChip></td>
        {/snippet}
      </DataTable>
    </Panel>

    <Panel title="Prochaines étapes">
      <div class="steps">
        {#each ranking.nextSteps as step (step)}
          <Button variant="secondary">{step}</Button>
        {/each}
      </div>
    </Panel>
  </div>

  <Panel title="Notes de revue" tone="accent">
    <ul class="rows">
      {#each ranking.notes as note (note.title)}
        <li>
          <ListRow title={note.title} detail={note.detail} />
        </li>
      {/each}
    </ul>
  </Panel>
</div>

<style>
  .detail-grid {
    display: grid;
    grid-template-columns: 280px 1fr 300px;
    gap: 1rem;
    align-items: start;
  }

  .center {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .profile {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .risk {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .risk-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .risk-label {
    flex: 1;
    font-size: 13px;
    font-weight: 600;
    color: var(--on-surface);
  }

  .risk-value {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 700;
    color: var(--primary);
  }

  .cell-name {
    font-weight: 600;
  }

  .cell-delta {
    font-weight: 700;
    color: var(--primary);
  }

  .steps {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .steps :global(.button) {
    width: auto;
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  @media (max-width: 1023px) {
    .detail-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
