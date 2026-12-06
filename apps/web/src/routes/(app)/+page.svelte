<script lang="ts">
import { createApiClient } from "@rankedbolt/api-client";
import { onMount } from "svelte";
import { PUBLIC_API_URL } from "$app/env/public";
import Button from "#lib/components/atoms/Button.svelte";
import Stat from "#lib/components/atoms/Stat.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import ListRow from "#lib/components/molecules/ListRow.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";
import DashboardTemplate from "#lib/templates/DashboardTemplate.svelte";

const api = createApiClient(PUBLIC_API_URL);
let status = $state("loading...");

onMount(async () => {
  const { data, error } = await api.health.get();
  status = error ? "API unavailable" : data.status;
});

const quickActions = [
  "NOUVELLE ANALYSE",
  "TOUS LES CLASSEMENTS",
  "GÉNÉRER UN RAPPORT",
  "EXPORTER LES DONNÉES",
];

const readyForReview = [
  { name: "Classement mensuel", detail: "12 entrées", chip: "PRÊT", tone: "normal" as const },
  { name: "Ligue régionale", detail: "8 entrées", chip: "À RELIRE", tone: "caution" as const },
  { name: "Coupe de printemps", detail: "21 entrées", chip: "PRÊT", tone: "normal" as const },
  { name: "Rapport T3", detail: "5 entrées", chip: "À RELIRE", tone: "caution" as const },
  { name: "Classement hebdo", detail: "9 entrées", chip: "PRÊT", tone: "normal" as const },
];

const flagged = [
  { name: "Classement mensuel", detail: "Écart de score > 15 pts", delta: "-18" },
  { name: "Ligue régionale", detail: "Données incomplètes", delta: "-11" },
  { name: "Coupe de printemps", detail: "Anomalie de classement", delta: "-07" },
];

const insights = [
  { label: "Délai moyen d'analyse", value: "2 j" },
  { label: "Précision du scoring", value: "92 %" },
  { label: "Analyses cette semaine", value: "24" },
];

const scheduleSlots = [
  { time: "10:00 – 10:30", label: "Revue du classement mensuel", detail: "Avec L. Fabre" },
  { time: "13:00 – 13:45", label: "Rattrapage ligue régionale", detail: "Avec l'équipe support" },
  { time: "15:10 – 15:30", label: "Validation rapport T3", detail: "Signature finale" },
];

const todayResults = [
  { value: "01", label: "Attention", tone: "caution" as const },
  { value: "04", label: "Risque élevé", tone: "high" as const },
  { value: "02", label: "Normal", tone: "normal" as const },
];

const today = new Date().toLocaleDateString("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
</script>

<svelte:head>
  <title>Tableau de bord — Ranked-Bolt</title>
</svelte:head>

<DashboardTemplate>
  {#snippet greeting()}
    <p class="greeting-title">Bonjour !</p>
    <p class="greeting-text">
      Vous avez {flagged.length} analyses à risque et {readyForReview.length} classements prêts pour revue.
    </p>
  {/snippet}

  {#snippet actions()}
    <StatusChip tone={status === "loading..." ? "caution" : "normal"}>API : {status}</StatusChip>
    <StatusChip tone="neutral">DONNÉES DE DÉMONSTRATION</StatusChip>
  {/snippet}

  {#snippet quickAccess()}
    <Panel title="Accès rapide" tone="ink">
      <div class="quick-list">
        {#each quickActions as action (action)}
          <Button variant="secondary">{action}</Button>
        {/each}
      </div>
    </Panel>
  {/snippet}

  {#snippet review()}
    <Panel title="Prêts pour revue" count="0{readyForReview.length}">
      <ul class="rows">
        {#each readyForReview as item (item.name)}
          <li>
            <ListRow title={item.name} detail={item.detail}>
              {#snippet trailing()}
                <StatusChip tone={item.tone}>{item.chip}</StatusChip>
              {/snippet}
            </ListRow>
          </li>
        {/each}
      </ul>
    </Panel>
  {/snippet}

  {#snippet risk()}
    <Panel title="Analyses à risque" count="0{flagged.length}">
      <ul class="rows">
        {#each flagged as item (item.name)}
          <li>
            <ListRow title={item.name} detail={item.detail}>
              {#snippet trailing()}
                <span class="delta">{item.delta}</span>
              {/snippet}
            </ListRow>
          </li>
        {/each}
      </ul>
    </Panel>
  {/snippet}

  {#snippet insight()}
    <Panel title="Temps d'analyse">
      <ul class="rows">
        {#each insights as item (item.label)}
          <li>
            <ListRow title={item.label}>
              {#snippet trailing()}
                <span class="metric">{item.value}</span>
              {/snippet}
            </ListRow>
          </li>
        {/each}
      </ul>
    </Panel>
  {/snippet}

  {#snippet schedule()}
    <Panel title="Planning du jour">
      {#snippet aside()}
        <span class="day">{today}</span>
      {/snippet}
      <ul class="rows">
        {#each scheduleSlots as slot (slot.time)}
          <li>
            <ListRow title={slot.label} detail={slot.detail}>
              {#snippet trailing()}
                <StatusChip tone="ink">{slot.time}</StatusChip>
              {/snippet}
            </ListRow>
          </li>
        {/each}
      </ul>
    </Panel>
  {/snippet}

  {#snippet results()}
    <Panel title="Résultats du jour">
      <div class="stats">
        {#each todayResults as item (item.label)}
          <Stat value={item.value} label={item.label} tone={item.tone} />
        {/each}
      </div>
    </Panel>
  {/snippet}
</DashboardTemplate>

<style>
  .greeting-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--on-surface);
  }

  .greeting-text {
    margin: 0.25rem 0 0;
    font-size: 14px;
    color: var(--on-surface-variant);
  }

  .quick-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .quick-list :global(.button.secondary) {
    background: transparent;
    border-color: var(--on-band-variant);
    color: var(--on-band);
  }

  .quick-list :global(.button.secondary:hover) {
    background: rgb(246 248 242 / 12%);
    border-color: var(--on-band);
    color: var(--on-band);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .delta {
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 700;
    color: var(--error-ink);
  }

  .metric {
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 700;
    color: var(--primary);
  }

  .day {
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }

  @media (max-width: 767px) {
    .stats {
      grid-template-columns: 1fr;
    }
  }
</style>
