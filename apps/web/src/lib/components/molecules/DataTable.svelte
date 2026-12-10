<script lang="ts" generics="T">
  import type { Snippet } from "svelte";

  let {
    columns,
    items,
    row,
  }: {
    columns: string[];
    items: T[];
    row: Snippet<[T]>;
  } = $props();
</script>

<div class="table-wrap">
  <table>
    <thead>
      <tr>
        {#each columns as column (column)}
          <th scope="col">{column}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each items as item (item)}
        <tr>{@render row(item)}</tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .table-wrap {
    overflow-x: auto;
  }

  tbody tr {
    animation: row-in 240ms cubic-bezier(0.2, 0, 0, 1) both;
  }

  tbody tr:nth-child(2) {
    animation-delay: 30ms;
  }

  tbody tr:nth-child(3) {
    animation-delay: 60ms;
  }

  tbody tr:nth-child(4) {
    animation-delay: 90ms;
  }

  tbody tr:nth-child(5) {
    animation-delay: 120ms;
  }

  tbody tr:nth-child(6) {
    animation-delay: 150ms;
  }

  tbody tr:nth-child(7) {
    animation-delay: 180ms;
  }

  tbody tr:nth-child(n + 8) {
    animation-delay: 210ms;
  }

  @keyframes row-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th {
    padding: 0.4rem 0.75rem 0.5rem;
    border-bottom: 1px solid var(--outline-variant);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-align: left;
    color: var(--on-surface-variant);
    white-space: nowrap;
  }

  .table-wrap :global(td) {
    padding: 0.6rem 0.75rem;
    border-bottom: 1px solid var(--outline-variant);
    font-size: 14px;
    color: var(--on-surface);
  }

  .table-wrap :global(tbody tr) {
    transition: background-color 120ms ease-out;
  }

  .table-wrap :global(tbody tr:hover) {
    background: var(--surface-dim);
  }

  .table-wrap :global(tbody tr:last-child td) {
    border-bottom: 0;
  }

  th:first-child,
  .table-wrap :global(td:first-child) {
    padding-left: 0;
  }

  th:last-child,
  .table-wrap :global(td:last-child) {
    padding-right: 0;
  }

  @media (max-width: 767px) {
    table {
      min-width: 540px;
    }

    .table-wrap {
      scrollbar-width: none;
    }

    .table-wrap::-webkit-scrollbar {
      display: none;
    }
  }
</style>
