<script lang="ts">
  import { error } from "@sveltejs/kit";
  import { page } from "$app/state";
  import Heatmap from "#lib/components/atoms/Heatmap.svelte";
  import { reportSections } from "#lib/report-sections.js";
  import Meter from "#lib/components/atoms/Meter.svelte";
  import Sparkline from "#lib/components/atoms/Sparkline.svelte";
  import StatusChip from "#lib/components/atoms/StatusChip.svelte";
  import TrendChart from "#lib/components/atoms/TrendChart.svelte";
  import Button from "#lib/components/atoms/Button.svelte";
  import Input from "#lib/components/atoms/Input.svelte";
  import DataTable from "#lib/components/molecules/DataTable.svelte";
  import SubNav from "#lib/components/molecules/SubNav.svelte";
  import Panel from "#lib/components/organisms/Panel.svelte";
  import { findCompany, type Rating } from "#lib/mocks/companies.js";

  const slug = page.params.id ?? "";
  const company = findCompany(slug);

  if (!company) {
    error(404, "Company not found");
  }


  function meterTone(tone: "high" | "caution" | "normal"): "high" | "caution" | "default" {
    return tone === "normal" ? "default" : tone;
  }

  const facts = [
    { label: "NAME", value: company.name },
    { label: "SECTOR", value: company.sector },
    { label: "SIZE", value: company.size },
    { label: "HQ", value: company.hq },
    { label: "REVIEWS", value: company.reviews },
  ];

  const lastScore = $derived(company.trend[company.trend.length - 1] ?? 0);

  const nextSteps = [
    {
      id: "request-response",
      index: "01",
      label: "REQUEST AN OFFICIAL RESPONSE FROM THE EMPLOYER",
      meta: "PRIORITY: HIGH · SLA: 72H",
      action: "REQUEST",
    },
    {
      id: "publish-rating",
      index: "02",
      label: "PUBLISH THE RATING UPDATE FOR THIS QUARTER",
      meta: "PRIORITY: HIGH · DUE: Q4 CLOSE",
      action: "PUBLISH",
    },
    {
      id: "add-note",
      index: "03",
      label: "ADD AN ANALYST NOTE TO ENRICH THE COMPANY DATA",
      meta: "PRIORITY: MEDIUM · OWNER: ANALYST",
      action: "ADD NOTE",
    },
  ];

  const scoreDrivers = [
    { label: "REVIEW VOLUME", weight: 72 },
    { label: "OVERTIME REPORTS", weight: 15 },
    { label: "TURNOVER DELTA", weight: 8 },
    { label: "OTHER FACTORS", weight: 5 },
  ];
</script>

<svelte:head>
  <title>{company.name} — RANKEDBOLT</title>
</svelte:head>

<SubNav sections={reportSections} label="Company sections" />

<div class="strip">
  <span>DATA: <strong>{company.dataStatus}</strong></span>
  <span>CONFIDENCE: <strong>{company.confidence}</strong></span>
  <span>SCORE TREND (30D): <strong>{company.trend30d}</strong></span>
</div>

<div class="sheet">
  <div class="side">
    <Panel title="COMPANY OVERVIEW" index="01" tone="ink">
      <div class="stat-duo">
        <div class="stat">
          <span>SECTOR RANK</span>
          <strong>#{company.rank}</strong>
        </div>
        <div class="stat">
          <span>PERCENTILE</span>
          <strong>{company.percentile}</strong>
        </div>
      </div>
      <dl class="facts">
        {#each facts as fact (fact.label)}
          <div class="fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        {/each}
      </dl>
      <div class="confidence">
        <div class="confidence-head">
          <span>DATA CONFIDENCE</span>
          <strong>{company.confidence}</strong>
        </div>
        <div class="confidence-bar"><span style:width="{company.confidence}"></span></div>
      </div>
      <div class="spark-block">
        <div class="spark-head">
          <span class="spark-label">AI SCORE — 90D</span>
          <strong class="spark-value">{lastScore}/100</strong>
        </div>
        <div class="spark-plot"><Sparkline points={company.trend} /></div>
        <p class="ov-foot">LAST IMPORT: NOV 28 · NEXT RE-MODERATION: DEC 12</p>
      </div>
    </Panel>

    <Panel title="RECOMMENDED NEXT STEPS" index="02" count="{nextSteps.length} PENDING">
      <ol class="steps">
        {#each nextSteps as step (step.id)}
          <li class="step">
            <span class="step-index">[{step.index}]</span>
            <div class="step-body">
              <p>{step.label}</p>
              <span class="step-meta">{step.meta}</span>
            </div>
            <Button variant="primary" compact>{step.action}</Button>
          </li>
        {/each}
      </ol>
      <p class="steps-foot">ACTIONS ARE LOGGED TO THE COMPANY AUDIT TRAIL. LAST ACTION: NOV 27 — RATING PUBLISHED.</p>
    </Panel>
  </div>

  <div class="center">
    <Panel title="SCORE OVERVIEW" index="03" tone="sage">
      <div class="meters">
        {#each company.scores as item (item.label)}
          <div class="meter-row">
            <Meter label="{item.label}: {item.level}" value={item.value} caption="{item.value}% OF 100%" tone={meterTone(item.tone)} />
            <StatusChip tone={item.tone}>{item.level}</StatusChip>
          </div>
        {/each}
      </div>
    </Panel>

    <Panel title="RATING DIMENSIONS" index="04">
      <DataTable columns={["DIMENSION", "CURRENT", "SECTOR BASE", "Δ VS SECTOR", "STATUS"]} items={company.ratings}>
        {#snippet row(entry: Rating)}
          <td class="cell-name">{entry.dimension}</td>
          <td>{entry.current}</td>
          <td>{entry.baseline}</td>
          <td>{entry.delta}</td>
          <td><StatusChip tone={entry.tone}>{entry.status}</StatusChip></td>
        {/snippet}
      </DataTable>
    </Panel>

    <Panel title="REVIEW SENTIMENT" index="05">
      {#snippet aside()}
        <span class="integrity">DATA INTEGRITY: 98%</span>
      {/snippet}
      <p class="heatmap-title">REVIEW VOLUME HEATMAP</p>
      <Heatmap matrix={company.heatmap} />
      <p class="session">LAST IMPORT: NOV 28</p>
      <p class="note">
        THE HEATMAP DISPLAYS THE VOLUME OF REVIEWS AGGREGATED PER DAY. A DISTINCT PATTERN INDICATES A
        SPECIFIC PERCEPTION PROFILE. A CONCENTRATION OF 256 KEY NEGATIVE SIGNALS HAS BEEN IDENTIFIED,
        EXHIBITING A BURNOUT PATTERN.
      </p>
    </Panel>
  </div>

  <div class="right">
    <Panel title="SCORE RATIONALE" index="06">
      <p class="drivers-title">KEY SCORE DRIVERS</p>
      <ul class="drivers">
        {#each scoreDrivers as driver (driver.label)}
          <li>
            <div class="driver-head">
              <span>{driver.label}</span>
              <strong>{driver.weight}%</strong>
            </div>
            <div class="driver-bar">
              <span style:width="{driver.weight}%"></span>
            </div>
          </li>
        {/each}
      </ul>
      <div class="boxes">
        <p class="rationale-box">
          AI CONCLUDES THAT THE REVIEW VOLUME SPIKE AND OVERTIME REPORTS ARE THE PRIMARY DRIVERS OF
          THE CURRENT LOW RANKEDBOLT SCORE.
        </p>
        <p class="rationale-warning">
          BASED ON THIS ANALYSIS, A RE-MODERATION OF THE PROFILE IN 2 WEEKS IS RECOMMENDED.
        </p>
      </div>
    </Panel>

    <Panel title="AI SCORE: 90-DAY TREND" index="07">
      <TrendChart points={company.trend} labels={["D-90", "D-60", "D-30", "TODAY"]} />
      <p class="finding-title">KEY FINDING:</p>
      <p class="finding">{company.finding}</p>
      <Button variant="primary" compact>EXPLORE FULL HISTORY</Button>
    </Panel>

    <Panel title="AI ASSISTANT" index="08">
      <p class="assistant-question">WHAT WOULD YOU LIKE TO EXPLORE FURTHER?</p>
      <div class="assistant-log">
        <p class="log-line user">[YOU] BREAKDOWN OF THE PAY &amp; BENEFITS TREND.</p>
        <p class="log-line ai">
          [AI] PAY SENTIMENT IS DOWN 4 PTS OVER 30 DAYS. 62% OF FLAGGED REVIEWS CITE OVERTIME.
          CONFIDENCE: HIGH.
        </p>
      </div>
      <div class="assistant-chips">
        <button class="chip" type="button">TURNOVER DRIVERS</button>
        <button class="chip" type="button">REVIEW ANOMALIES</button>
        <button class="chip" type="button">SECTOR POSITION</button>
      </div>
      <div class="assistant-row">
        <Input id="assistant-input" placeholder="ASK A QUESTION ABOUT THIS COMPANY..." />
        <Button variant="primary" compact>ASK</Button>
      </div>
    </Panel>
  </div>
</div>

<style>
  .strip {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    padding: 0.7rem 1.1rem;
    border-radius: var(--radius-md);
    background: var(--surface);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .strip strong {
    color: var(--on-surface);
  }

  .sheet {
    display: grid;
    grid-template-columns: minmax(260px, 0.9fr) 1.7fr minmax(280px, 1fr);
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
  .center :global(.panel),
  .right :global(.panel) {
    flex: 0 0 auto;
  }

  .stat-duo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 1px solid rgb(248 248 244 / 30%);
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.8rem 0.9rem;
  }

  .stat:first-child {
    border-right: 1px solid rgb(248 248 244 / 30%);
  }

  .stat span {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-band-variant);
  }

  .stat strong {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-band);
  }

  .facts {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0.25rem 0 0;
  }

  .fact {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 0.1rem;
  }

  .fact + .fact {
    border-top: 1px dashed rgb(248 248 244 / 25%);
  }

  .fact dt {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-band-variant);
  }

  .fact dd {
    margin: 0;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.03em;
    text-align: right;
    text-transform: uppercase;
    color: var(--on-band);
    overflow-wrap: anywhere;
  }

  .confidence {
    margin-top: 1.1rem;
  }

  .confidence-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.45rem;
  }

  .confidence-head span {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-band-variant);
  }

  .confidence-head strong {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-band);
  }

  .confidence-bar {
    height: 10px;
    border: 1px solid rgb(248 248 244 / 30%);
    background: rgb(248 248 244 / 8%);
  }

  .confidence-bar span {
    display: block;
    height: 100%;
    background: var(--accent);
    transform-origin: left;
    animation: bar-in 400ms cubic-bezier(0.2, 0, 0, 1) 150ms both;
  }

  .spark-block {
    margin-top: 1.1rem;
    padding-top: 0.9rem;
    border-top: 1px dashed rgb(248 248 244 / 30%);
  }

  .spark-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }

  .spark-label {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-band-variant);
  }

  .spark-value {
    font-family: var(--font-display);
    font-size: 16px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-band);
  }

  .spark-plot {
    color: var(--accent);
  }

  .ov-foot {
    margin: 0.8rem 0 0;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-band-variant);
  }

  .steps {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .step {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 0.85rem;
    padding: 0.85rem 0;
  }

  .step + .step {
    border-top: 1px solid var(--outline-variant);
  }

  .step-index {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    color: var(--on-surface-variant);
  }

  .step-body p {
    margin: 0 0 0.3rem;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.45;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .step-meta {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--on-surface-variant);
  }

  .steps-foot {
    margin-top: 0.9rem;
    padding-top: 0.85rem;
    border-top: 1px dashed var(--outline-variant);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    line-height: 1.6;
    color: var(--on-surface-variant);
  }

  .meters {
    display: flex;
    flex-direction: column;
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
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--primary);
  }

  .heatmap-title {
    margin: 0 0 0.75rem;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .session {
    margin: 1rem 0 0;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .note {
    max-width: 68ch;
    margin: 0.75rem 0 0;
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .drivers-title {
    margin: 0 0 0.65rem;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .drivers {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    margin: 0 0 1.15rem;
    padding: 0;
    list-style: none;
  }

  .driver-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.35rem;
  }

  .driver-head span {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .driver-head strong {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .driver-bar {
    height: 10px;
    border: 1px solid var(--outline-variant);
    background: var(--surface-low);
  }

  .driver-bar span {
    display: block;
    height: 100%;
    background: var(--primary);
    transform-origin: left;
    animation: bar-in 350ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  .drivers li:nth-child(2) .driver-bar span {
    animation-delay: 60ms;
  }

  .drivers li:nth-child(3) .driver-bar span {
    animation-delay: 120ms;
  }

  .drivers li:nth-child(4) .driver-bar span {
    animation-delay: 180ms;
  }

  @keyframes bar-in {
    from {
      transform: scaleX(0);
    }

    to {
      transform: scaleX(1);
    }
  }

  .rationale-box {
    max-width: 68ch;
    margin: 1.15rem 0 0;
    padding: 0.9rem 1rem;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface);
  }

  .rationale-warning {
    max-width: 68ch;
    margin: 0.8rem 0 0;
    padding: 0.9rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--caution-container);
    font-size: 14px;
    line-height: 1.65;
    color: var(--caution);
  }

  .finding-title {
    margin: 1.15rem 0 0.35rem;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .finding {
    max-width: 68ch;
    margin: 0 0 1.1rem;
    font-size: 14px;
    line-height: 1.65;
    color: var(--on-surface);
  }

  .assistant-question {
    margin: 0 0 0.9rem;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.5;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--on-surface);
  }

  .assistant-log {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-bottom: 1rem;
  }

  .log-line {
    margin: 0;
    padding: 0.7rem 0.9rem;
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.6;
    letter-spacing: 0.03em;
  }

  .log-line.user {
    background: var(--surface-dim);
    color: var(--on-surface);
  }

  .log-line.ai {
    background: var(--accent);
    color: var(--on-surface);
  }

  .assistant-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  .chip {
    padding: 0.4rem 0.75rem;
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
    transition:
      border-color 120ms ease-out,
      color 120ms ease-out;
  }

  .chip:hover {
    border-color: var(--outline);
    color: var(--primary);
  }

  .assistant-row {
    display: flex;
    align-items: stretch;
    gap: 0.6rem;
  }

  .assistant-row > :global(.input-wrap) {
    flex: 1;
  }

  .assistant-row :global(input) {
    border-style: dashed;
  }

  .boxes {
    display: flex;
    flex-direction: column;
  }

  .cell-name {
    font-weight: 500;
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

  @media (max-width: 1279px) {
    .sheet {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .center {
      grid-column: 1 / -1;
      order: -1;
    }

    .boxes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1rem;
      align-items: start;
    }

    .rationale-box,
    .rationale-warning {
      margin: 0;
    }
  }

  @media (max-width: 767px) {
    .sheet {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }

    .side,
    .center,
    .right {
      gap: 0.75rem;
    }

    .center {
      grid-column: auto;
      order: 0;
    }

    .boxes {
      grid-template-columns: 1fr;
    }

    .step {
      grid-template-columns: auto 1fr;
      row-gap: 0.5rem;
    }

    .step > :global(button) {
      grid-column: 2;
      justify-self: start;
    }
  }
</style>
