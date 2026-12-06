<script lang="ts">
import { createApiClient } from "@rankedbolt/api-client";
import { onMount } from "svelte";
import { PUBLIC_API_URL } from "$app/env/public";
import BarMeter from "#lib/components/atoms/BarMeter.svelte";
import Button from "#lib/components/atoms/Button.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";

const api = createApiClient(PUBLIC_API_URL);
let status = $state("loading...");

onMount(async () => {
  const { data, error } = await api.health.get();
  status = error ? "API unavailable" : data.status;
});

const readyForReview = [
  { name: "CLASSEMENT MENSUEL", detail: "12 entrées", tone: "normal" as const, chip: "PRÊT" },
  { name: "LIGUE REGIONALE", detail: "8 entrées", tone: "caution" as const, chip: "A RELIRE" },
  { name: "COUPE PRINTEMPS", detail: "21 entrées", tone: "normal" as const, chip: "PRÊT" },
  { name: "RAPPORT Q3", detail: "5 entrées", tone: "caution" as const, chip: "A RELIRE" },
];

const flagged = [
  { name: "CLASSEMENT MENSUEL", detail: "Ecart de score > 15 pts", delta: "-18" },
  { name: "LIGUE REGIONALE", detail: "Donnees incompletes", delta: "-11" },
  { name: "COUPE PRINTEMPS", detail: "Anomalie de classement", delta: "-07" },
];

const metrics = [
  { label: "Precision", value: 92, display: "92%" },
  { label: "Volume traité", value: 74, display: "1 480" },
  { label: "Fraicheur des donnees", value: 61, display: "61%" },
  { label: "Latence API", value: 35, display: "210 ms", tone: "caution" as const },
];

const week = [
  { day: "LUN", load: 65 },
  { day: "MAR", load: 80 },
  { day: "MER", load: 45 },
  { day: "JEU", load: 90 },
  { day: "VEN", load: 70 },
  { day: "SAM", load: 25 },
  { day: "DIM", load: 10 },
];

const density = [
  { label: "S-24", value: 42 },
  { label: "S-25", value: 58 },
  { label: "S-26", value: 74 },
  { label: "S-27", value: 51 },
  { label: "S-28", value: 88 },
  { label: "S-29", value: 66 },
];

const today = new Date().toLocaleDateString("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
</script>

<header class="overview">
  <div class="overview-head">
    <div>
      <p class="overview-eyebrow">VUE D'ENSEMBLE DU JOUR</p>
      <h1>Tableau de bord</h1>
    </div>
    <div class="overview-meta">
      <span class="overview-date">{today}</span>
      <StatusChip tone="ink">DONNÉES DE DÉMONSTRATION</StatusChip>
      <StatusChip tone={status === "loading..." ? "caution" : "normal"}>API : {status}</StatusChip>
    </div>
  </div>
  <dl class="overview-stats">
    <div><dt>Analyses actives</dt><dd>24</dd></div>
    <div><dt>Alertes ouvertes</dt><dd>03</dd></div>
    <div><dt>Prêtes pour revue</dt><dd>04</dd></div>
    <div><dt>Résultats du jour</dt><dd>07</dd></div>
  </dl>
</header>

<div class="grid">
  <Panel index="01" title="Accès rapide" tone="accent">
    <div class="quick-access">
      <Button variant="secondary">NOUVELLE ANALYSE</Button>
      <Button variant="secondary">TOUS LES CLASSEMENTS</Button>
      <Button variant="secondary">GÉNÉRER UN RAPPORT</Button>
      <Button variant="secondary">EXPORTER LES DONNÉES</Button>
    </div>
  </Panel>

  <Panel index="02" title="Prêts pour revue">
    {#snippet aside()}
      <StatusChip tone="neutral">{readyForReview.length}</StatusChip>
    {/snippet}
    <ul class="row-list">
      {#each readyForReview as item (item.name)}
        <li>
          <div class="row-text">
            <span class="row-title">{item.name}</span>
            <span class="row-detail">{item.detail}</span>
          </div>
          <StatusChip tone={item.tone}>{item.chip}</StatusChip>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel index="03" title="Analyses à risque">
    {#snippet aside()}
      <StatusChip tone="high">{flagged.length}</StatusChip>
    {/snippet}
    <ul class="row-list">
      {#each flagged as item (item.name)}
        <li>
          <div class="row-text">
            <span class="row-title">{item.name}</span>
            <span class="row-detail">{item.detail}</span>
          </div>
          <span class="delta">{item.delta}</span>
        </li>
      {/each}
    </ul>
  </Panel>

  <Panel index="04" title="Métriques">
    <BarMeter items={metrics} />
  </Panel>

  <Panel index="05" title="Résultats du jour">
    <div class="results">
      <div class="result"><span class="result-count">01</span><StatusChip tone="caution">ATTENTION</StatusChip></div>
      <div class="result"><span class="result-count">04</span><StatusChip tone="high">RISQUE ÉLEVÉ</StatusChip></div>
      <div class="result"><span class="result-count">02</span><StatusChip tone="normal">NORMAL</StatusChip></div>
    </div>
  </Panel>

  <Panel index="06" title="Semaine à venir">
    <div class="week">
      {#each week as day (day.day)}
        <div class="day">
          <span class="day-label">{day.day}</span>
          <div class="day-track">
            <div class="day-fill" style="height: {day.load}%"></div>
          </div>
        </div>
      {/each}
    </div>
  </Panel>

  <Panel index="07" title="Densité d'analyses">
    {#snippet aside()}
      <StatusChip tone="neutral">6 SEMAINES</StatusChip>
    {/snippet}
    <div class="week density">
      {#each density as point (point.label)}
        <div class="day">
          <span class="day-value">{point.value}</span>
          <div class="day-track">
            <div class="day-fill accent" style="height: {point.value}%"></div>
          </div>
          <span class="day-label">{point.label}</span>
        </div>
      {/each}
    </div>
  </Panel>
</div>

<style>
  .overview {
    border: 1px solid var(--band);
    background: var(--band);
    color: var(--on-band);
    padding: 1.25rem 1.5rem;
  }

  .overview-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .overview-eyebrow {
    margin: 0 0 0.35rem;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--on-band-variant);
  }

  h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 30px;
    line-height: 34px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .overview-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .overview-date {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-band-variant);
  }

  .overview-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    margin: 1.25rem 0 0;
    border: 1px solid var(--on-band-variant);
    background: var(--on-band-variant);
  }

  .overview-stats div {
    background: var(--band);
    padding: 0.6rem 0.9rem;
  }

  .overview-stats dt {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--on-band-variant);
  }

  .overview-stats dd {
    margin: 0.25rem 0 0;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    color: var(--accent);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    align-items: start;
  }

  .quick-access {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.6rem;
  }

  .row-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
  }

  .row-list li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 0;
    border-bottom: 1px solid var(--outline-variant);
  }

  .row-list li:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .row-text {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  .row-title {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 600;
  }

  .row-detail {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
    text-transform: uppercase;
  }

  .delta {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    color: var(--error-ink);
  }

  .results {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .result {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .result-count {
    font-family: var(--font-display);
    font-size: 20px;
    font-weight: 700;
    min-width: 2.5rem;
  }

  .week {
    display: flex;
    align-items: stretch;
    gap: 0.5rem;
    height: 140px;
  }

  .day {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    min-width: 0;
  }

  .day-label {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.08em;
    color: var(--on-surface-variant);
  }

  .day-value {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--on-surface);
  }

  .day-track {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: flex-end;
    border: 1px solid var(--outline-variant);
    background: var(--surface-low);
  }

  .day-fill {
    width: 100%;
    background: var(--primary);
  }

  .day-fill.accent {
    background: var(--accent);
  }

  .density .day-track {
    order: 2;
  }

  .density .day-label {
    order: 3;
  }

  @media (max-width: 1023px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 767px) {
    .overview {
      padding: 1rem;
    }

    h1 {
      font-size: 24px;
      line-height: 28px;
    }

    .overview-stats {
      grid-template-columns: repeat(2, 1fr);
    }

    .grid {
      grid-template-columns: 1fr;
    }

    .quick-access {
      grid-template-columns: 1fr;
    }

    .week {
      height: 110px;
    }
  }
</style>
