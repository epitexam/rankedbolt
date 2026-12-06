<script lang="ts">
  import { error } from "@sveltejs/kit";
  import { page } from "$app/state";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Button from "#lib/components/atoms/Button.svelte";
  import Input from "#lib/components/atoms/Input.svelte";
  import DataTable from "#lib/components/molecules/DataTable.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { findPatient, type Entry } from "#lib/mocks/patients.js";

  const slug = page.params.id ?? "";
  const patient = findPatient(slug);

  if (!patient) {
    error(404, "Patient not found");
  }

  const subnav = [
    "OVERVIEW",
    "BIOMARKER DETAILS",
    "LUNG FUNCTION",
    "ANALYTICS",
    "RISK SIMULATOR",
    "PATIENT HISTORY",
    "NOTES & ORDERS",
  ];

  const riskDrivers = [
    { label: "AGE", value: "72%" },
    { label: "ALDEHYDE LEVELS", value: "15%" },
    { label: "FAMILY HISTORY", value: "8%" },
    { label: "OTHER FACTORS", value: "5%" },
  ];
</script>

<svelte:head>
  <title>{patient.name} — RANKEDBOLT</title>
</svelte:head>

<nav class="subnav" aria-label="Patient sections">
  {#each subnav as section, index (section)}
    <a class="subnav-link" class:active={index === 0} href="#overview">{section}</a>
  {/each}
</nav>

<div class="strip">
  <span>SAMPLE: <strong>{patient.sample}</strong></span>
  <span>CONFIDENCE: <strong>{patient.confidence}</strong></span>
  <span>RISK TREND (30D): <strong>{patient.trend30d}</strong></span>
</div>

<div class="sheet">
  <div class="side">
    <Panel title="PATIENT OVERVIEW" tone="ink">
      <ul class="profile">
        <li><span>NAME:</span><strong>{patient.name}</strong></li>
        <li><span>AGE:</span><strong>{patient.age}</strong></li>
        <li><span>GENDER:</span><strong>{patient.gender}</strong></li>
        <li><span>BMI:</span><strong>{patient.bmi}</strong></li>
        <li><span>SMOKING STATUS:</span><strong>{patient.smoking}</strong></li>
      </ul>
    </Panel>

    <Panel title="RECOMMENDED NEXT STEPS">
      <ol class="steps">
        <li>
          <p>SCHEDULE A FOLLOW-UP BREATH TEST IN 2 WEEKS</p>
          <Button variant="primary" compact>SCHEDULE</Button>
        </li>
        <li>
          <p>PREPARE A CONDITIONAL CT SCAN ORDER</p>
          <Button variant="primary" compact>PREPARE ORDER</Button>
        </li>
        <li>
          <p>ADD CLINICAL NOTES TO ENRICH THE PATIENT'S DATA</p>
          <Button variant="primary" compact>ADD NOTE</Button>
        </li>
      </ol>
    </Panel>
  </div>

  <div class="center">
    <Panel title="AI RISK OVERVIEW" tone="sage">
      <div class="meters">
        {#each patient.risk as item (item.label)}
          <div class="meter-row">
            <Meter label="{item.label}: {item.level}" value={item.value} caption="{item.value}% OF 100%" tone={item.tone === "high" ? "high" : item.tone === "caution" ? "caution" : "default"} />
            <StatusChip tone={item.tone === "high" ? "high" : item.tone === "caution" ? "caution" : "normal"}>{item.level}</StatusChip>
          </div>
        {/each}
      </div>
    </Panel>

    <Panel title="BREATH BIOMARKERS">
      <DataTable columns={["ANALYTE", "CURRENT", "BASELINE", "Δ VS BASE", "STATUS"]} items={patient.entries}>
        {#snippet row(entry: Entry)}
          <td class="cell-name">{entry.analyte}</td>
          <td>{entry.current}</td>
          <td>{entry.baseline}</td>
          <td>{entry.delta}</td>
          <td><StatusChip tone={entry.tone}>{entry.status}</StatusChip></td>
        {/snippet}
      </DataTable>
    </Panel>

    <Panel title="BREATHPRINT ANALYSIS">
      {#snippet aside()}
        <span class="integrity">TEST INTEGRITY: 98%</span>
      {/snippet}
      <p class="heatmap-title">VOC DISTRIBUTION HEATMAP</p>
      <Heatmap matrix={patient.heatmap} />
      <p class="session">SESSION DURATION: 3:12 MIN</p>
      <p class="note">
        THE HEATMAP DISPLAYS THE CONCENTRATION OF BIOMARKERS. A DISTINCT PATTERN INDICATES A SPECIFIC
        METABOLIC PROFILE. A CONCENTRATION OF 256 KEY VOC SIGNAL HAS BEEN IDENTIFIED, EXHIBITING A
        METABOLIC PATTERN.
      </p>
    </Panel>
  </div>

  <div class="right">
    <Panel title="RISK RATIONALE">
      <p class="drivers-title">KEY RISK DRIVERS</p>
      <ul class="drivers">
        {#each riskDrivers as driver (driver.label)}
          <li><span>{driver.label}</span><strong>{driver.value}</strong></li>
        {/each}
      </ul>
      <p class="rationale-box">
        AI CONCLUDES THAT ADVANCED AGE AND ELEVATED ALDEHYDE LEVELS ARE THE PRIMARY DRIVERS FOR THE
        CURRENT HIGH-RISK SCORE.
      </p>
      <p class="rationale-warning">
        BASED ON THIS RISK ANALYSIS, A FOLLOW-UP TEST IN 2 WEEKS IS RECOMMENDED.
      </p>
    </Panel>

    <Panel title="AI RISK SCORE: 90-DAY TREND">
      <TrendChart points={patient.trend} labels={["D-90", "D-60", "D-30", "TODAY"]} />
      <p class="finding-title">KEY FINDING:</p>
      <p class="finding">{patient.finding}</p>
      <Button variant="primary" compact>EXPLORE FULL HISTORY</Button>
    </Panel>

    <Panel title="AI ASSISTANT" tone="sage">
      <p class="assistant-question">WHAT WOULD YOU LIKE TO EXPLORE FURTHER?</p>
      <Input id="assistant-input" placeholder="GIVE ME A BREAKDOWN OF THE ALDEHYDE TREND." />
    </Panel>
  </div>
</div>

<style>
  .subnav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem 0;
  }

  .subnav-link {
    padding: 0.3rem 0.75rem;
    border-radius: var(--radius-pill);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--on-surface-variant);
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }

  .subnav-link:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .subnav-link.active {
    background: var(--primary);
    color: var(--on-primary);
  }

  .strip {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    padding: 0.7rem 1.1rem;
    border-radius: var(--radius-md);
    background: var(--surface);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .strip strong {
    color: var(--on-surface);
  }

  .sheet {
    display: grid;
    grid-template-columns: 280px 1fr 300px;
    gap: 1rem;
    align-items: stretch;
  }

  .side,
  .right,
  .center {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .side :global(.panel),
  .right :global(.panel) {
    flex: 1;
    min-height: 0;
  }

  .center :global(.panel:nth-child(1)),
  .center :global(.panel:nth-child(3)) {
    flex: 1;
    min-height: 0;
  }

  .profile {
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .profile li {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--outline-variant);
    font-size: 13px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .profile li:last-child {
    border-bottom: 0;
  }

  .profile span {
    color: var(--on-band-variant);
  }

  .profile strong {
    color: var(--on-band);
  }

  .steps {
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-evenly;
    margin: 0;
    padding: 0;
    list-style: none;
    gap: 1.25rem;
  }

  .steps p {
    margin: 0 0 0.6rem;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .meters {
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-evenly;
    gap: 1.1rem;
  }

  .meter-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .meter-row :global(.meter) {
    flex: 1;
  }

  .integrity {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--primary);
  }

  .heatmap-title {
    margin: 0 0 0.75rem;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .session {
    margin: 1rem 0 0;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .note {
    margin: 0.75rem 0 0;
    font-size: 13px;
    font-style: italic;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .drivers-title {
    margin: 0 0 0.65rem;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .drivers {
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-evenly;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .drivers li {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0.65rem 0;
    border-bottom: 1px dotted var(--outline);
    font-size: 13px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .drivers li:last-child {
    border-bottom: 0;
  }

  .rationale-box {
    margin: 1.15rem 0 0;
    padding: 0.9rem 1rem;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface);
  }

  .rationale-warning {
    margin: 0.8rem 0 0;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--caution-container);
    font-size: 13px;
    line-height: 1.65;
    color: var(--caution);
  }

  .finding-title {
    margin: 1.15rem 0 0.35rem;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .finding {
    margin: 0 0 1.1rem;
    font-size: 13px;
    line-height: 1.65;
    color: var(--on-surface);
  }

  .assistant-question {
    margin: 0 0 0.9rem;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .cell-name {
    font-weight: 600;
  }

  .side :global(.panel:nth-child(2)),
  .center :global(.panel:nth-child(2)),
  .right :global(.panel:nth-child(2)) {
    animation-delay: 60ms;
  }

  .center :global(.panel:nth-child(3)),
  .right :global(.panel:nth-child(3)) {
    animation-delay: 120ms;
  }

  @media (max-width: 1023px) {
    .sheet {
      grid-template-columns: 1fr;
    }
  }
</style>
