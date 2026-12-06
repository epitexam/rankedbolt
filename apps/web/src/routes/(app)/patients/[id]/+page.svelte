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

  type Entry = {
    analyte: string;
    current: string;
    baseline: string;
    delta: string;
    status: string;
    tone: "normal" | "caution" | "high";
  };

  type Patient = {
    name: string;
    age: string;
    gender: string;
    bmi: string;
    smoking: string;
    sample: string;
    confidence: string;
    trend30d: string;
    risk: { label: string; value: number; level: string; tone: "high" | "caution" | "normal" }[];
    entries: Entry[];
    heatmap: (0 | 1 | 2 | 3)[][];
    trend: number[];
    finding: string;
  };

  const patients: Record<string, Patient> = {
    "anna-k": {
      name: "ANNA K.",
      age: "46",
      gender: "FEMALE",
      bmi: "23.8",
      smoking: "NON-SMOKER",
      sample: "VALID",
      confidence: "91%",
      trend30d: "+5%",
      risk: [
        { label: "EARLY LUNG RISK", value: 72, level: "HIGH", tone: "high" },
        { label: "ONCOLOGY SIGNAL", value: 29, level: "LOW", tone: "normal" },
        { label: "METABOLIC SIGNAL", value: 41, level: "MODERATE", tone: "caution" },
        { label: "INFLAMMATORY SIGNAL", value: 35, level: "LOW", tone: "normal" },
      ],
      entries: [
        { analyte: "ACETONE", current: "1.02x", baseline: "1.00x", delta: "+2%", status: "NORMAL", tone: "normal" },
        { analyte: "ISOPRENE", current: "0.96x", baseline: "1.00x", delta: "-4%", status: "NORMAL", tone: "normal" },
        { analyte: "ALDEHYDES", current: "1.18x", baseline: "1.00x", delta: "+18%", status: "ELEVATED", tone: "high" },
      ],
      heatmap: [
        [1, 2, 3, 2, 1, 0, 1],
        [2, 3, 3, 2, 1, 1, 0],
        [1, 2, 3, 3, 2, 1, 1],
        [0, 1, 2, 3, 2, 1, 0],
        [1, 1, 2, 2, 1, 0, 0],
      ],
      trend: [30, 34, 33, 40, 38, 46, 52],
      finding:
        "AI HAS IDENTIFIED 5 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO ELEVATED ALDEHYDE LEVELS.",
    },
    "david-l": {
      name: "DAVID L.",
      age: "58",
      gender: "MALE",
      bmi: "27.4",
      smoking: "FORMER SMOKER",
      sample: "VALID",
      confidence: "88%",
      trend30d: "+3%",
      risk: [
        { label: "EARLY LUNG RISK", value: 55, level: "MODERATE", tone: "caution" },
        { label: "ONCOLOGY SIGNAL", value: 22, level: "LOW", tone: "normal" },
        { label: "METABOLIC SIGNAL", value: 61, level: "HIGH", tone: "high" },
        { label: "INFLAMMATORY SIGNAL", value: 30, level: "LOW", tone: "normal" },
      ],
      entries: [
        { analyte: "ACETONE", current: "1.11x", baseline: "1.00x", delta: "+11%", status: "ELEVATED", tone: "high" },
        { analyte: "ISOPRENE", current: "0.99x", baseline: "1.00x", delta: "-1%", status: "NORMAL", tone: "normal" },
        { analyte: "ALDEHYDES", current: "1.06x", baseline: "1.00x", delta: "+6%", status: "CAUTION", tone: "caution" },
      ],
      heatmap: [
        [0, 1, 2, 2, 1, 0, 0],
        [1, 2, 2, 3, 2, 1, 0],
        [1, 1, 3, 2, 2, 1, 1],
        [0, 1, 2, 2, 1, 1, 0],
        [0, 0, 1, 2, 1, 0, 0],
      ],
      trend: [40, 38, 42, 41, 45, 44, 48],
      finding:
        "AI HAS IDENTIFIED 3 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO METABOLIC SHIFT.",
    },
    "maria-g": {
      name: "MARIA G.",
      age: "39",
      gender: "FEMALE",
      bmi: "22.1",
      smoking: "NON-SMOKER",
      sample: "VALID",
      confidence: "93%",
      trend30d: "+2%",
      risk: [
        { label: "EARLY LUNG RISK", value: 34, level: "LOW", tone: "normal" },
        { label: "ONCOLOGY SIGNAL", value: 12, level: "LOW", tone: "normal" },
        { label: "METABOLIC SIGNAL", value: 28, level: "LOW", tone: "normal" },
        { label: "INFLAMMATORY SIGNAL", value: 58, level: "HIGH", tone: "high" },
      ],
      entries: [
        { analyte: "ACETONE", current: "1.01x", baseline: "1.00x", delta: "+1%", status: "NORMAL", tone: "normal" },
        { analyte: "ISOPRENE", current: "0.94x", baseline: "1.00x", delta: "-6%", status: "CAUTION", tone: "caution" },
        { analyte: "ALDEHYDES", current: "1.02x", baseline: "1.00x", delta: "+2%", status: "NORMAL", tone: "normal" },
      ],
      heatmap: [
        [0, 0, 1, 1, 0, 0, 0],
        [1, 1, 2, 1, 1, 0, 0],
        [0, 2, 2, 2, 1, 1, 0],
        [0, 1, 1, 2, 1, 0, 0],
        [0, 0, 1, 1, 0, 0, 0],
      ],
      trend: [22, 25, 24, 28, 27, 30, 32],
      finding:
        "AI HAS IDENTIFIED 2 HIGH-RISK ANOMALIES IN THE LAST PERIOD, PRIMARILY LINKED TO INFLAMMATORY SPIKE.",
    },
  };

  const otherPatients: Record<string, Patient> = {
    "emily-smith": patients["maria-g"],
    "olivia-chen": patients["maria-g"],
    "ben-carter": patients["david-l"],
    "olivia-johnson": patients["maria-g"],
    "olivia-smith": patients["maria-g"],
  };

  const slug = page.params.id ?? "";
  const patient = patients[slug] ?? otherPatients[slug];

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
  <title>{patient.name} — PULMIFY</title>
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
    font-size: 11px;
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
    font-size: 11px;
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
    align-items: start;
  }

  .side,
  .right,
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
  }

  .profile li {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--outline-variant);
    font-size: 12px;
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
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .steps p {
    margin: 0 0 0.5rem;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .meters {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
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
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--primary);
  }

  .heatmap-title {
    margin: 0 0 0.6rem;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .session {
    margin: 0.75rem 0 0;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .note {
    margin: 0.5rem 0 0;
    font-size: 12px;
    font-style: italic;
    line-height: 1.5;
    color: var(--on-surface-variant);
  }

  .drivers-title {
    margin: 0 0 0.5rem;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .drivers {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .drivers li {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0.35rem 0;
    border-bottom: 1px dotted var(--outline);
    font-size: 12px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .drivers li:last-child {
    border-bottom: 0;
  }

  .rationale-box {
    margin: 0.9rem 0 0;
    padding: 0.7rem 0.9rem;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    font-size: 12px;
    line-height: 1.5;
    color: var(--on-surface);
  }

  .rationale-warning {
    margin: 0.6rem 0 0;
    padding: 0.7rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--caution-container);
    font-size: 12px;
    line-height: 1.5;
    color: var(--caution);
  }

  .finding-title {
    margin: 0.9rem 0 0.25rem;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .finding {
    margin: 0 0 0.9rem;
    font-size: 12px;
    line-height: 1.5;
    color: var(--on-surface);
  }

  .assistant-question {
    margin: 0 0 0.75rem;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .cell-name {
    font-weight: 600;
  }

  @media (max-width: 1023px) {
    .sheet {
      grid-template-columns: 1fr;
    }
  }
</style>
