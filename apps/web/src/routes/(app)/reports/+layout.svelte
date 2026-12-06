<script lang="ts">
  import SubNav from "#lib/components/molecules/SubNav.svelte";
  import { reportSections } from "#lib/report-sections.js";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<SubNav sections={reportSections} label="Report sections" />

{@render children()}
