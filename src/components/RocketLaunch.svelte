<script>
  // The little rocket beside the name. Click it: it shakes on a cloud of smoke, leaves
  // the top of the screen, and its capsule drifts back down under three parachutes.
  // "launch again!" puts the rocket back.
  import { onDestroy } from 'svelte';

  // Timings in ms, all counted from the click.
  const LIFTOFF = 900; // shaking ends
  const GONE = LIFTOFF + 500; // off the top of the screen
  const RETURN = GONE + 3500; // capsule appears
  // How long the capsule takes to come down; "launch again!" waits for it. The smoke
  // starts clearing as soon as the rocket is gone (the .smoke transition sets how long).
  const DESCENT = 3200;
  const LANDED = RETURN + DESCENT;

  /** 'ready' | 'shaking' | 'launching' | 'away' | 'landing' */
  let phase = $state('ready');
  let smoke = $state(false);
  let again = $state(false);
  // How far above its pad the rocket has to travel to be off the screen.
  let lift = $state(600);

  // Narrow windows leave little space between the landing spot and the column's edge.
  // The parachutes shrink to fit, and "launch again!" shifts left; the capsule stays put.
  let chuteScale = $state(1);
  let againShift = $state(0);
  let againSmall = $state(false);

  function fitLanding() {
    const box = pad.getBoundingClientRect();
    const edge = pad.closest('.hero')?.getBoundingClientRect().right ?? window.innerWidth;
    const room = edge - (box.left + box.width / 2) - 3;
    // Half the widths of the parachutes and of the "launch again!" text, in pixels.
    chuteScale = Math.min(1, room / 54);
    // The text also gets smaller there, so that shifting it doesn't run into the name.
    againSmall = room < 41;
    againShift = againSmall ? Math.min(0, room - 36) : 0;
  }

  let pad;
  let rocketButton = $state();
  let timers = [];
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  onDestroy(clearTimers);

  function launch() {
    if (phase !== 'ready') return;
    fitLanding();
    // With reduced motion requested, go straight to the landed capsule.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      phase = 'landing';
      again = true;
      return;
    }
    lift = pad.getBoundingClientRect().bottom + 60;
    phase = 'shaking';
    smoke = true;
    at(LIFTOFF, () => (phase = 'launching'));
    at(GONE, () => {
      phase = 'away';
      smoke = false;
    });
    at(RETURN, () => (phase = 'landing'));
    at(LANDED, () => (again = true));
  }

  function reset() {
    clearTimers();
    phase = 'ready';
    smoke = false;
    again = false;
    // The button it was on is going away, so hand focus back to the rocket.
    queueMicrotask(() => rocketButton?.focus({ preventScroll: true }));
  }

  // Parachute canopies: where each one's base is centered, and its stripes (the middle
  // gore and the two either side of it).
  const ORANGE = '#5a7016';
  const WHITE = '#ffffff';
  const CHUTES = [
    { x: 29, y: 38, outer: ORANGE, middle: WHITE },
    { x: 91, y: 38, outer: ORANGE, middle: WHITE },
    { x: 60, y: 28, outer: WHITE, middle: ORANGE },
  ];

  // Smoke puffs: center x, center y, radius (in the pad's 120×150 box), start delay.
  const PUFFS = [
    [60, 134, 19, 0],
    [38, 138, 15, 90],
    [83, 137, 16, 140],
    [20, 142, 11, 260],
    [101, 141, 12, 300],
    [49, 124, 12, 380],
    [74, 123, 11, 440],
  ];
</script>

<svelte:window onresize={fitLanding} />

<div class="pad" bind:this={pad} style={`--lift: ${lift}px`}>
  {#if phase === 'ready' || phase === 'shaking' || phase === 'launching'}
    <button
      type="button"
      class="rocket {phase}"
      bind:this={rocketButton}
      onclick={launch}
      aria-label="Launch the rocket"
      title="Launch!"
    >
      <svg viewBox="0 3 60 106" aria-hidden="true">
        <g class="flame">
          <path d="M22 104 Q30 140 38 104 Z" fill="#d9ed92" />
          <path d="M26 104 Q30 126 34 104 Z" fill="#f3f9d4" />
        </g>
        <!-- fins -->
        <path d="M19 74 L5 102 L5 108 L19 100 Z" fill="#1f3b63" />
        <path d="M41 74 L55 102 L55 108 L41 100 Z" fill="#1f3b63" />
        <!-- booster -->
        <path d="M19 44 H41 V100 H19 Z" fill="#ffffff" />
        <path d="M19 52 H41 V58 H19 Z" fill="#d9ed92" />
        <path d="M23 100 H37 L39 106 H21 Z" fill="#121c2b" />
        <!-- capsule: the part that comes back -->
        <path d="M19 44 Q19 14 30 4 Q41 14 41 44 Z" fill="#2f5a96" />
        <circle cx="30" cy="29" r="5.5" fill="#bed4f5" />
      </svg>
    </button>
  {/if}

  {#if phase === 'landing'}
    <div class="descent" style={`--descent: ${DESCENT}ms`} aria-hidden="true">
      <div class="swing">
        <svg viewBox="0 0 120 90">
          <!-- Lines and canopies scale about the top of the capsule. -->
          <g transform={`translate(60 66) scale(${chuteScale}) translate(-60 -66)`}>
          <!-- lines -->
          <path
            d="M3 38 L55 66 M29 38 L57 65 M92 38 L63 65 M117 38 L65 66 M34 28 L58 64 M86 28 L62 64 M55 38 L58 65 M65 38 L62 65"
            stroke="#7d8ba3"
            stroke-width="0.8"
            fill="none"
          />
          <!-- Three canopies, the middle one drawn last so it sits in front. -->
          {#each CHUTES as { x, y, outer, middle }}
            <g transform={`translate(${x} ${y})`}>
              <path d="M-26 0 C-26 -35 26 -35 26 0 Q17.3 -6 8.7 0 Q0 -6 -8.7 0 Q-17.3 -6 -26 0 Z" fill={outer} />
              <path d="M-8.7 0 C-11 -20 -5 -26 0 -26.2 C5 -26 11 -20 8.7 0 Q0 -6 -8.7 0 Z" fill={middle} />
            </g>
          {/each}
          </g>
          <!-- capsule -->
          <path d="M48 87 Q48 69 60 61 Q72 69 72 87 Z" fill="#2f5a96" />
          <circle cx="60" cy="76" r="4.2" fill="#bed4f5" />
          <path d="M47 86 H73 L70 90 H50 Z" fill="#121c2b" />
        </svg>
      </div>
    </div>
  {/if}

  {#if again}
    <button type="button" class="again" class:small={againSmall} style={`translate: ${againShift}px`} onclick={reset}>
      launch again!
    </button>
  {/if}

  <svg class="smoke" class:on={smoke} viewBox="0 46 120 104" aria-hidden="true">
    {#if phase !== 'ready'}
      {#each PUFFS as [x, y, r, delay]}
        <circle class="puff" cx={x} cy={y} {r} style={`animation-delay: ${delay}ms`} />
      {/each}
    {/if}
  </svg>
</div>

<style>
  /* Everything is placed against this box; the flights leave it freely. */
  .pad {
    position: relative;
    z-index: 2;
    width: 7.5rem;
    height: 6.5rem;
  }

  button {
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    cursor: pointer;
  }

  .rocket {
    position: absolute;
    left: 50%;
    bottom: 0.25rem;
    width: 3.25rem;
    margin-left: -1.625rem;
    transition: transform 200ms ease;
  }

  svg {
    display: block;
    width: 100%;
    overflow: visible;
  }

  /* A soft shadow in place of outlines, so the white parts show on the pale panel. */
  .rocket svg,
  .swing svg {
    filter: drop-shadow(0 1px 2px rgba(18, 28, 43, 0.4));
  }

  .rocket.ready:hover,
  .rocket.ready:focus-visible {
    transform: translateY(-3px);
  }

  .flame {
    display: none;
    transform-origin: 30px 104px;
  }

  .shaking .flame,
  .launching .flame {
    display: block;
    animation: flicker 120ms linear infinite alternate;
  }

  .rocket.shaking {
    cursor: default;
    animation: shake 90ms linear infinite;
  }

  .rocket.launching {
    cursor: default;
    animation: liftoff 500ms cubic-bezier(0.55, 0, 1, 0.45) forwards;
  }

  .descent {
    position: absolute;
    left: 0.25rem;
    right: 0.25rem;
    bottom: calc(1.1rem + var(--landing-raise, 0rem));
    pointer-events: none;
    animation: descend var(--descent) cubic-bezier(0.25, 0.6, 0.45, 1) backwards;
  }

  /* Swings from the canopies, settling as it comes to rest. */
  .swing {
    transform-origin: 50% 8%;
    animation: swing var(--descent) ease-in-out;
  }

  .again {
    position: absolute;
    left: 0;
    right: 0;
    bottom: var(--landing-raise, 0rem);
    color: var(--hero-link);
    font-size: 0.8rem;
    text-decoration: underline;
    text-underline-offset: 2px;
    animation: appear 500ms ease backwards;
  }

  .again.small {
    font-size: 0.7rem;
  }

  .again:hover,
  .again:focus-visible {
    color: var(--hero-link-hover);
  }

  .smoke {
    position: absolute;
    inset: 0;
    height: 100%;
    pointer-events: none;
    opacity: 0;
    transition: opacity 2000ms ease;
  }

  .smoke.on {
    opacity: 1;
    transition: none;
  }

  .puff {
    fill: rgba(105, 128, 163, 0.4);
    transform-box: fill-box;
    transform-origin: center;
    animation: billow 900ms ease-out both;
  }

  @keyframes shake {
    0%,
    100% {
      transform: translate(0, 0) rotate(0);
    }
    25% {
      transform: translate(-2px, 1px) rotate(-1.5deg);
    }
    75% {
      transform: translate(2px, -1px) rotate(1.5deg);
    }
  }

  @keyframes flicker {
    from {
      transform: scaleY(0.75);
    }
    to {
      transform: scaleY(1.15);
    }
  }

  @keyframes liftoff {
    to {
      transform: translateY(calc(-1 * var(--lift)));
    }
  }

  @keyframes descend {
    from {
      transform: translateY(calc(-1 * var(--lift)));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(9deg);
    }
    20% {
      transform: rotate(-8deg);
    }
    40% {
      transform: rotate(7deg);
    }
    60% {
      transform: rotate(-5deg);
    }
    80% {
      transform: rotate(2.5deg);
    }
    100% {
      transform: rotate(0);
    }
  }

  @keyframes billow {
    from {
      transform: scale(0.2);
      opacity: 0;
    }
    to {
      transform: scale(1.15);
      opacity: 1;
    }
  }

  @keyframes appear {
    from {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .descent,
    .swing,
    .again {
      animation: none;
    }

    .rocket {
      transition: none;
    }
  }
</style>
