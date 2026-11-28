<script>
  // A small switch in the bottom-right corner of the viewport that turns the
  // background's rainbow grid on. Off by default — see src/lib/rainbowGrid.ts for the
  // shared storage and broadcast. It renders off at build time, since localStorage isn't
  // available then; onMount corrects it to whatever was last chosen.
  //
  // The whole control (label text + switch pill) is ONE <button>, not a small
  // switch with an inert label next to it — per direct feedback, only the tiny
  // pill itself used to be clickable, which read as an annoyingly small target.
  // Padding on the button (compensated by pulling bottom/right in by the same
  // amount) grows the actual hit area further still without moving the visible
  // switch's own on-screen position.
  import { onMount } from 'svelte';
  import { getRainbowGridEnabled, setRainbowGridEnabled } from '../lib/rainbowGrid';

  let enabled = $state(false);

  onMount(() => {
    enabled = getRainbowGridEnabled();
  });

  function toggle() {
    enabled = !enabled;
    setRainbowGridEnabled(enabled);
  }
</script>

<button
  type="button"
  class="grid-toggle"
  role="switch"
  aria-checked={enabled}
  aria-label="Enable rainbow grid"
  onclick={toggle}
>
  <span class="label">enable rainbow grid</span>
  <span class="switch-track" class:on={enabled}>
    <span class="thumb" class:on={enabled}></span>
  </span>
</button>

<style>
  .grid-toggle {
    /* Fixed to the viewport, not the page — stays put in the corner regardless of
       scroll position. Bottom-right per direct instruction; z-index keeps it above
       ordinary page content (the halftone canvas is z-index:0, page content is
       z-index:1). padding+the smaller bottom/right offset
       together enlarge the clickable box while keeping the visible switch pill at
       the exact same on-screen spot as a bare 1.75rem/1.75rem inset with no
       padding would have put it (bottom/right + padding, below, sum to that). */
    position: fixed;
    bottom: 1.15rem;
    right: 1.15rem;
    z-index: 50;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    /* Dialed back down from an earlier 3/2 scale-up — per direct feedback that
       came out too big — to roughly 1.15x of the original size instead: still a
       bit larger than before, well short of the previous 1.5x pass. */
    padding: 0.8rem 0.6rem;
    margin: 0;
    border: none;
    border-radius: 999px;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background 150ms ease;
  }

  .grid-toggle:hover,
  .grid-toggle:focus-visible {
    background: rgba(255, 255, 255, 0.06);
  }

  .label {
    font-size: 0.75rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--page-text-dim);
    user-select: none;
    /* Two short lines, to cover less of the page behind. */
    max-width: 9.5em;
    line-height: 1.4;
    text-align: right;
  }

  .switch-track {
    position: relative;
    width: 34px;
    height: 19px;
    flex-shrink: 0;
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.06);
    transition: background 150ms ease, border-color 150ms ease;
  }

  .switch-track.on {
    background: var(--link);
    border-color: var(--link);
  }

  .thumb {
    position: absolute;
    top: 1px;
    left: 1px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: var(--page-text);
    transition: transform 150ms ease;
  }

  .thumb.on {
    transform: translateX(17px);
  }

  @media (max-width: 640px) {
    .grid-toggle {
      bottom: 0.3rem;
      right: 0.3rem;
    }

    .label {
      display: none;
    }
  }
</style>
