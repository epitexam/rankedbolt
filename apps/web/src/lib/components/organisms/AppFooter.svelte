<footer class="app-footer">
  <span>LUNG HEALTH</span>
  <span>RANKEDBOLT-POWERED</span>
</footer>

<style>
  .app-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem var(--gutter-desktop);
    border-top: 1px solid var(--outline-variant);
    background: var(--surface-low);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  @media (max-width: 767px) {
    .app-footer {
      padding: 0.75rem 1rem;
      font-size: 11px;
    }
  }
</style>
