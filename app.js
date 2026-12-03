(() => {
  const PHASES = [
    {
      id: "downwind",
      label: "Downwind",
      title: "Downwind",
      intent: "Stabilize the pattern and set up a consistent approach.",
      view: "pattern",
      checklist: [
        "Abeam touchdown point: carb heat (if required), power back, begin descent.",
        "Confirm landing checklist complete — mixture, prop, fuel, belts, flaps as briefed.",
        "Scan for traffic; keep runway in sight and maintain pattern altitude until abeam.",
        "Note wind: drift, crab, and how it will affect base and final.",
      ],
      cue: "Key thought: “Am I configured and descending on schedule?”",
      pattern: { x: 420, y: 140, rot: 180 },
      profile: null,
    },
    {
      id: "base",
      label: "Base",
      title: "Base",
      intent: "Turn toward final while judging glide path and spacing.",
      view: "pattern",
      checklist: [
        "Look at the runway — high or low? Adjust power and bank early.",
        "Add flaps per your procedure once descent rate is under control.",
        "Keep coordinated: no skidding turns close to the ground later.",
        "Brief the go-around now so it is automatic if the approach goes sour.",
      ],
      cue: "Key thought: “Will this base put me on a stable final?”",
      pattern: { x: 420, y: 290, rot: 90 },
      profile: null,
    },
    {
      id: "final",
      label: "Final",
      title: "Final",
      intent: "Establish a stabilized approach to the aiming point.",
      view: "profile",
      checklist: [
        "Wings level, aligned with centerline (or slight crab for crosswind).",
        "Pick an aiming point short of the intended touchdown zone.",
        "Trim for hands-off speed; small power changes for path, pitch for speed.",
        "If unstable below a safe altitude — go around. No hero landings.",
      ],
      cue: "Key thought: “Stable path, stable speed, runway centerline.”",
      pattern: { x: 244, y: 250, rot: 0 },
      profile: {
        x: 100,
        y: 95,
        rot: -10,
        caption: "Aiming point steady in the windshield — adjust power for path",
        gearMode: "flying",
      },
    },
    {
      id: "short-final",
      label: "Short",
      title: "Short Final",
      intent: "Fine-tune path and prepare for the roundout.",
      view: "profile",
      checklist: [
        "Eyes primarily outside — peripheral scan for centerline and drift.",
        "Power as needed; avoid large pitch changes that balloon or sink.",
        "Decide wheel landing vs three-point (and stick with the plan).",
        "Hands and feet ready: elevator for attitude, rudder for alignment.",
      ],
      cue: "Key thought: “Am I still on the aiming point with energy to flare?”",
      pattern: { x: 244, y: 180, rot: 0 },
      profile: {
        x: 220,
        y: 160,
        rot: -8,
        caption: "Closing the runway — hold attitude, nudge path with power",
        gearMode: "flying",
      },
    },
    {
      id: "flare",
      label: "Flare",
      title: "Flare / Roundout",
      intent: "Arrest the descent and transition to the landing attitude.",
      view: "profile",
      checklistShared: [
        "Shift eyes down the runway — judge height by peripheral vision.",
        "Smoothly raise the nose to stop the descent rate near the surface.",
        "Keep the longitudinal axis aligned with the runway with rudder.",
        "Do not dump the nose or yank — feel for the cushion of ground effect.",
      ],
      checklistByLanding: {
        "three-point": [
          "Continue raising the nose toward a full stall / three-point attitude.",
        ],
        wheel: [
          "Level into a slightly tail-low attitude — mains first, tail still flying.",
        ],
      },
      cueByLanding: {
        "three-point": "Key thought: “Hold it off into a full three-point attitude.”",
        wheel: "Key thought: “Round out nearly level — mains first, tail still flying.”",
      },
      pattern: { x: 244, y: 120, rot: 0 },
      profileByLanding: {
        "three-point": {
          x: 330,
          y: 230,
          rot: -14,
          caption: "Round out into a three-point attitude — hold it off",
          gearMode: "flare-3pt",
        },
        wheel: {
          x: 330,
          y: 235,
          rot: -4,
          caption: "Round out nearly level — plant the mains, keep flying the tail",
          gearMode: "flare-wheel",
        },
      },
    },
    {
      id: "touchdown",
      label: "Touch",
      title: "Touchdown",
      intent: "Touch in the chosen attitude and stay ahead of the airplane.",
      view: "profile",
      checklistByLanding: {
        "three-point": [
          "Touch all three at once in a nose-high / stall attitude.",
          "As mains and tailwheel contact, keep the stick coming aft.",
          "Use rudder immediately for any swing — never brake to straighten first.",
          "If you bounce high or porpoise — power and go around.",
        ],
        wheel: [
          "Touch on the main wheels with the tail still up and flying.",
          "A firm-but-smooth touch helps; then hold forward pressure to keep the tail up.",
          "Track straight with rudder; be ready for a bounce or skip.",
          "If the bounce is big — go around rather than chasing it.",
        ],
      },
      cueByLanding: {
        "three-point": "Key thought: “Stick back — keep weight on the tailwheel.”",
        wheel: "Key thought: “Mains on, tail flying — pin it with forward stick.”",
      },
      pattern: { x: 244, y: 90, rot: 0 },
      profileByLanding: {
        "three-point": {
          x: 400,
          y: 248,
          rot: -16,
          caption: "Three-point contact — stick continues aft",
          gearMode: "td-3pt",
        },
        wheel: {
          x: 400,
          y: 248,
          rot: -2,
          caption: "Wheel landing — mains planted, forward stick, tail up",
          gearMode: "td-wheel",
        },
      },
    },
    {
      id: "rollout",
      label: "Roll",
      title: "Rollout",
      intent: "Stay directional until you are slow enough to taxi.",
      view: "profile",
      checklistByLanding: {
        "three-point": [
          "Full aft stick as speed bleeds — keep the tail planted.",
          "Dance on the rudders; small, quick corrections beat big ones.",
          "Brakes only when tracking straight and needed — never locked.",
          "Crosswind: into-wind aileron as you slow; expect weathervaning.",
        ],
        wheel: [
          "Hold forward stick until the elevator loses authority, then ease the tail down.",
          "Once the tailwheel is down, bring the stick full aft.",
          "Rudder for centerline; brakes only when straight and slow.",
          "Crosswind: into-wind aileron throughout the rollout.",
        ],
      },
      cue: "Key thought: “The landing isn’t over until you’re taxiing slowly.”",
      pattern: { x: 244, y: 70, rot: 0 },
      profileByLanding: {
        "three-point": {
          x: 500,
          y: 248,
          rot: -16,
          caption: "Rolling out three-point — stick aft, feet busy",
          gearMode: "roll-3pt",
        },
        wheel: {
          x: 500,
          y: 248,
          rot: -10,
          caption: "Tail coming down — then stick aft for the rest of the rollout",
          gearMode: "roll-wheel",
        },
      },
    },
  ];

  const els = {
    phasePill: document.getElementById("phasePill"),
    phaseRail: document.getElementById("phaseRail"),
    phaseTitle: document.getElementById("phaseTitle"),
    phaseIntent: document.getElementById("phaseIntent"),
    checklist: document.getElementById("checklist"),
    phaseCue: document.getElementById("phaseCue"),
    btnNext: document.getElementById("btnNext"),
    btnReplay: document.getElementById("btnReplay"),
    btnThreePoint: document.getElementById("btnThreePoint"),
    btnWheel: document.getElementById("btnWheel"),
    patternView: document.getElementById("patternView"),
    profileView: document.getElementById("profileView"),
    patternPlane: document.getElementById("patternPlane"),
    profilePlane: document.getElementById("profilePlane"),
    profileCaption: document.getElementById("profileCaption"),
    tailWheel: document.getElementById("tailWheel"),
    tailStrut: document.getElementById("tailStrut"),
  };

  const state = {
    index: 0,
    landing: "three-point",
    animFrame: null,
  };

  function checklistFor(phase) {
    if (phase.checklist) return phase.checklist;
    const shared = phase.checklistShared || [];
    const specific = (phase.checklistByLanding && phase.checklistByLanding[state.landing]) || [];
    return [...shared, ...specific];
  }

  function cueFor(phase) {
    if (phase.cueByLanding) return phase.cueByLanding[state.landing];
    return phase.cue || "";
  }

  function profileFor(phase) {
    if (phase.profileByLanding) return phase.profileByLanding[state.landing];
    return phase.profile;
  }

  function buildRail() {
    els.phaseRail.innerHTML = "";
    PHASES.forEach((phase, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-dot";
      btn.textContent = phase.label;
      btn.title = phase.title;
      btn.dataset.index = String(i);
      btn.addEventListener("click", () => goTo(i));
      els.phaseRail.appendChild(btn);
    });
  }

  function updateRail() {
    [...els.phaseRail.children].forEach((btn, i) => {
      btn.classList.toggle("is-current", i === state.index);
      btn.classList.toggle("is-done", i < state.index);
      btn.setAttribute("aria-current", i === state.index ? "step" : "false");
      if (i === state.index) {
        const inline =
          i === 0 ? "start" : i === PHASES.length - 1 ? "end" : "center";
        btn.scrollIntoView({ inline, block: "nearest", behavior: "smooth" });
      }
    });
  }

  function renderChecklist(items) {
    els.checklist.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      els.checklist.appendChild(li);
    });
  }

  function setView(view) {
    const pattern = view === "pattern";
    els.patternView.classList.toggle("is-hidden", !pattern);
    els.profileView.classList.toggle("is-hidden", pattern);
  }

  function applyGearMode(mode) {
    // Tailwheel visual: higher when flying/wheel-landing, lower when three-point / tail down
    const configs = {
      flying: { cy: 8, strutY: 8 },
      "flare-3pt": { cy: 6, strutY: 6 },
      "flare-wheel": { cy: 10, strutY: 10 },
      "td-3pt": { cy: 5.5, strutY: 5.5 },
      "td-wheel": { cy: 11, strutY: 11 },
      "roll-3pt": { cy: 5.5, strutY: 5.5 },
      "roll-wheel": { cy: 6, strutY: 6 },
    };
    const c = configs[mode] || configs.flying;
    els.tailWheel.setAttribute("cy", String(c.cy));
    els.tailStrut.setAttribute("y2", String(c.strutY));
  }

  function animateTransform(element, from, to, duration, onDone) {
    if (state.animFrame) cancelAnimationFrame(state.animFrame);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      element.setAttribute(
        "transform",
        `translate(${to.x}, ${to.y}) rotate(${to.rot})`
      );
      onDone && onDone();
      return;
    }

    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const e = ease(t);
      const x = from.x + (to.x - from.x) * e;
      const y = from.y + (to.y - from.y) * e;
      const rot = from.rot + (to.rot - from.rot) * e;
      element.setAttribute("transform", `translate(${x}, ${y}) rotate(${rot})`);
      if (t < 1) {
        state.animFrame = requestAnimationFrame(frame);
      } else {
        state.animFrame = null;
        onDone && onDone();
      }
    }

    state.animFrame = requestAnimationFrame(frame);
  }

  function readTransform(element, fallback) {
    const t = element.getAttribute("transform") || "";
    const m = t.match(/translate\(([^,]+),\s*([^)]+)\)\s*rotate\(([^)]+)\)/);
    if (!m) return { ...fallback };
    return {
      x: parseFloat(m[1]),
      y: parseFloat(m[2]),
      rot: parseFloat(m[3]),
    };
  }

  function animatePhaseVisual(phase, replay) {
    setView(phase.view);

    if (phase.view === "pattern" && phase.pattern) {
      const from = replay
        ? { x: phase.pattern.x - 20, y: phase.pattern.y - 20, rot: phase.pattern.rot }
        : readTransform(els.patternPlane, phase.pattern);
      animateTransform(els.patternPlane, from, phase.pattern, replay ? 700 : 900);
      return;
    }

    const profile = profileFor(phase);
    if (!profile) return;

    applyGearMode(profile.gearMode || "flying");
    els.profileCaption.textContent = profile.caption;

    const from = replay
      ? { x: profile.x - 40, y: profile.y - 30, rot: profile.rot + 4 }
      : readTransform(els.profilePlane, profile);
    animateTransform(els.profilePlane, from, profile, replay ? 750 : 1000);
  }

  function pulsePill() {
    els.phasePill.classList.remove("is-pulse");
    // Force reflow so animation can retrigger
    void els.phasePill.offsetWidth;
    els.phasePill.classList.add("is-pulse");
    window.setTimeout(() => els.phasePill.classList.remove("is-pulse"), 280);
  }

  function render(options = {}) {
    const phase = PHASES[state.index];
    const { replay = false } = options;

    els.phasePill.textContent = phase.label;
    els.phaseTitle.textContent = phase.title;
    els.phaseIntent.textContent = phase.intent;
    els.phaseCue.textContent = cueFor(phase);
    renderChecklist(checklistFor(phase));
    updateRail();
    pulsePill();
    animatePhaseVisual(phase, replay);

    const last = state.index === PHASES.length - 1;
    els.btnNext.textContent = last ? "Start over" : "Continue";
  }

  function goTo(index, opts) {
    state.index = Math.max(0, Math.min(PHASES.length - 1, index));
    render(opts);
  }

  function next() {
    if (state.index >= PHASES.length - 1) {
      goTo(0, { replay: true });
      return;
    }
    goTo(state.index + 1);
  }

  function setLanding(type) {
    state.landing = type;
    els.btnThreePoint.classList.toggle("is-active", type === "three-point");
    els.btnWheel.classList.toggle("is-active", type === "wheel");
    els.btnThreePoint.setAttribute("aria-pressed", String(type === "three-point"));
    els.btnWheel.setAttribute("aria-pressed", String(type === "wheel"));
    render({ replay: true });
  }

  els.btnNext.addEventListener("click", next);
  els.btnReplay.addEventListener("click", () => render({ replay: true }));
  els.btnThreePoint.addEventListener("click", () => setLanding("three-point"));
  els.btnWheel.addEventListener("click", () => setLanding("wheel"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      if (e.target.closest("button, a, input, textarea")) return;
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(state.index - 1);
    }
  });

  buildRail();
  setLanding("three-point");
})();
