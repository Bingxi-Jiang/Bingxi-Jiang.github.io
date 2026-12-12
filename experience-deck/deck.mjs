const tracks = [
  {
    id: "engineering",
    label: "Engineering",
    organizations: ["GenPulse", "Dassault Systèmes", "GTechFin Inc", "Fresh Road Inc", "Ping An Technology"]
  },
  {
    id: "research",
    label: "Research",
    organizations: ["USC ISI · Artificial Intelligence & Complex Systems", "UCI Relational Cognition Lab", "UCI CS / Xie Lab", "DeepEM Lab, UCI", "Carnegie Mellon University"]
  }
];

const switchStyles = [
  ["sliding", "Sliding capsule"],
  ["quiet", "Quiet capsule"],
  ["underline", "Underline"],
  ["separate", "Separate pills"]
];

const cardUpdates = {
  "GenPulse": {
    role: "Founding Engineer",
    dates: "Oct 2026 – Present",
    location: "San Francisco, CA",
    logo: "/media/logos/genpulse.png",
    summary: "I’m rebuilding GenPulse’s production stack, from model serving and databases to the APIs behind customer reports. I lead iOS and Android development for Google Play and the App Store, keeping regional builds and backend integrations aligned across our global deployments. I also work directly with business customers and consumers, answering technical questions and debugging API, model, data, and app issues.",
    bullets: [
      {
        label: "Production inference rollout",
        detail: "Moved 10 Shanghai detection routes to managed inference and kept local failover. For single-spectrum requests with detections, observed production P95 latency fell 42%, from 6.29s to 3.63s."
      },
      {
        label: "Database migration and sync",
        detail: "Verified 405,407 rows across 135 tables in the initial migration from MySQL and PostgreSQL to CloudBase for Supabase. Set up 30-minute incremental sync while both legacy databases continued taking production writes."
      },
      {
        label: "B2B API metering and reporting",
        detail: "Shipped a monthly usage ledger for 100,000 detection units. Made quota deductions atomic so rejected requests used zero units, then reconciled production usage and delivered the report to the customer."
      }
    ],
    tags: ["Production inference", "PostgreSQL", "MySQL", "Java", "Usage metering", "CAD"]
  },
  "Dassault Systèmes": {
    role: "AI Engineer Intern",
    organization: "Dassault Systèmes · BIOVIA",
    dates: "Jun – Sep 2026",
    summary: "I built BIOVIA’s migration proof of concept from scratch and owned it end to end. It moved Selenium-based Geb tests to Playwright and TypeScript, and the results led a senior director to approve a wider rollout to engineering and QA teams.",
    bullets: [
      {
        label: "Migration automation",
        detail: "Built a pipeline to convert legacy Geb tests with Playwright MCP. It ran generated tests, verified repairs, and resumed multi-role workflows using saved browser sessions. The pipeline cut migration time by 69%."
      },
      {
        label: "Validation and runtime performance",
        detail: "Replaced fixed waits with browser and network events. A 23-step workflow went from 16–20 minutes to 3–4 minutes as checks rose from 6 to 23. After stabilization, 27 of 30 GitLab CI runs passed."
      },
      {
        label: "Framework design and adoption",
        detail: "Built reusable TypeScript modules for iframes, grids, sessions, and APIs. New workflows took about a day to implement, down from a week. More than 50 engineers and QA staff used the shared framework."
      }
    ],
    tags: ["TypeScript", "Playwright", "MCP", "GitLab CI", "API design", "Databricks"]
  },
  "GTechFin Inc": {
    summary: "I built GTechFin’s internal video pipeline from scratch and owned it end to end. It combined competitor, creator, and trend research with concept scoring and recursive prompt refinement, turning product briefs into scripts, storyboards, and rendered marketing videos.",
    bullets: [
      {
        label: "Brief-to-video production",
        detail: "Connected research, scripting, and rendering into one workflow. Across roughly 30 runs, it went from brief to generated video in about 20 minutes. Seven external creators averaged about three hours for the same stage."
      },
      {
        label: "Reference retrieval",
        detail: "Benchmarked MongoDB, Elasticsearch, and cosine-similarity search on 500–5,000 reference videos. Indexed captions and tags by video ID. The self-hosted index replaced paid vector search."
      },
      {
        label: "Workflow recovery",
        detail: "Exposed pipeline stages through a Typer CLI and MCP. Stored artifacts and stage status in MySQL so retries could reuse completed work. For Apify timeouts, kept the search parameters and capped retries at three."
      }
    ],
    tags: ["Python", "Typer", "MCP", "MySQL", "Vector retrieval", "Workflow orchestration"]
  },
  "Fresh Road Inc": {
    summary: "I turned internal test APIs and function calls into reusable modules in an n8n-style visual workflow builder. I used that builder to assemble a real-time voice backend that turned live calls into transcripts, model outputs, and CRM updates.",
    bullets: [
      {
        label: "Live voice infrastructure",
        detail: "Streamed Twilio audio to Deepgram through a Node.js and WebSocket backend. Connected transcripts to LLMs and the CRM. The platform supported concurrent calls across 25 deployments."
      },
      {
        label: "Recovery and observability",
        detail: "Split transcription, summarization, and CRM sync across six BullMQ and Redis queues. Added retries, backoff, and deduplication, cutting failures from 10% to 3%. Used correlation IDs and Sentry to trace faults across services."
      },
      {
        label: "Inference cost and latency",
        detail: "Benchmarked LLM providers on quality, latency, and cost. Added caching, shorter prompts, and task-based routing. Model spend fell 32% and p95 latency fell 18%."
      }
    ],
    tags: ["Node.js", "WebSockets", "Twilio", "Deepgram", "BullMQ", "Redis", "MongoDB", "Sentry"]
  },
  "Ping An Technology": {
    role: "Algorithm Engineer Intern",
    summary: "I worked on vehicle-damage recognition and automated assessment reports. I developed several image-processing algorithms, including three for image enhancement, and researched state-of-the-art vision models for the pipeline.",
    bullets: [
      {
        label: "Training data quality",
        detail: "Built a six-stage Pandas and MySQL pipeline for 2.27 million vehicle-damage images. Added deduplication and leakage-safe dataset splits to protect evaluation quality. Preprocessing time fell 30%."
      },
      {
        label: "Multimodal model tuning",
        detail: "Curated hard examples and balanced the training data. Fine-tuned Qwen2.5-VL with LoRA and distributed multi-GPU training. Measured recall improved by 10% and precision by 6%."
      },
      {
        label: "Inference and downstream adoption",
        detail: "Used ONNX, INT8 quantization, and dynamic batching for faster serving. On a fixed benchmark, p95 latency fell 38% and throughput rose 50%. Packaged the prototype for downstream systems handling 10,000+ requests per day."
      }
    ],
    tags: ["Pandas", "Qwen2.5-VL", "PyTorch", "LoRA", "ONNX", "FastAPI", "Kubernetes"]
  },
  "UCI Relational Cognition Lab": {
    dates: "Jan – Jun 2026 (follow-up ongoing)",
    summary: "Our research asks how closely language models’ moral judgments align with human values and how those judgments shift with context. I built tools for the lab’s relational reasoning and Virtue Semantics studies to run controlled comparisons across models and inspect ratings and token probabilities.",
    bullets: [
      {
        label: "Evaluation at scale",
        detail: "Built a PyTorch evaluation pipeline covering 100,000+ prompts across Gemma, Qwen, and Llama. Used batching and distributed inference to scale the runs. Linear probes and activation patching helped identify relational signals."
      },
      {
        label: "Rating protocol and context effects",
        detail: "Helped replace lists of 12 virtues with one defined rating target per prompt. Compared ratings with and without distractor text. The study covered 4,200 paired trials across seven models and 24 virtues."
      },
      {
        label: "Token probabilities and score validity",
        detail: "Measured how much probability models assigned to valid rating digits. Used raw token probabilities to retain the mass assigned to other answers. Valid digits captured 84.28% for Llama 3.1 8B and 98.59% for 70B."
      }
    ],
    tags: ["PyTorch", "LLM evaluation", "Distributed inference", "Activation patching", "Linear probes", "Token probabilities"]
  },
  "UCI CS / Xie Lab": {
    summary: "I built an n8n-style dashboard with an AI assistant for bioinformatics researchers with limited programming experience. The assistant organizes a researcher’s question into a visual workflow. Researchers can inspect how steps were tested, trace where the data came from, and see what each step produced.",
    bullets: [
      {
        label: "Guided analysis",
        detail: "Designed the agent for researchers with an analysis goal and limited coding experience. Made the goal the starting point. The prototype guided users through the analysis as a workflow."
      },
      {
        label: "Workflow generation and tool use",
        detail: "Based workflow generation on real computational research tasks. Expressed each proposed analysis as a sequence of steps. Added tool guidance alongside those steps so researchers could carry them out."
      },
      {
        label: "Error explanations and recovery",
        detail: "Added recovery support for failed analysis steps. The agent explained what went wrong. It also suggested how the researcher could continue the workflow."
      }
    ],
    tags: ["LLM agents", "Workflow generation", "Tool integration", "Error recovery", "Bioinformatics"]
  },
  "DeepEM Lab, UCI": {
    summary: "The lab studied trends in lithium-ion battery performance, including what limits useful cycle life and where it could improve. I built a classifier to identify batteries that meet cycle-life targets and standardized how the lab compared qualification models.",
    bullets: [
      {
        label: "Battery qualification pipeline",
        detail: "Built a classifier for battery cycle-life qualification. The experiments used about 210,000 battery records. Test accuracy rose from 52% to 87%."
      },
      {
        label: "Model-family comparison",
        detail: "Compared logistic regression, XGBoost, neural networks, and SVMs. Tested PCA with SVM to compare a reduced feature representation. Used a shared benchmark to compare all model families on the same task."
      },
      {
        label: "Reproducible model selection",
        detail: "Standardized preprocessing and cross-validation. Applied a consistent hyperparameter tuning procedure. Tracked results in MLflow so the lab could revisit model-selection decisions."
      }
    ],
    tags: ["Logistic regression", "XGBoost", "SVM", "Cross-validation", "Hyperparameter tuning", "MLflow"]
  },
  "Carnegie Mellon University": {
    summary: "Oliver Kroemer’s agricultural robotics research studies safe contact with leaves and branches in dense canopies. I explored a related problem in cloth folding, using synthetic data to train a model to recognize garment landmarks for robotic manipulation.",
    bullets: [
      {
        label: "Synthetic training data",
        detail: "Used Blender to render garments from multiple viewpoints. The pipeline extracted keypoints automatically and exported COCO annotations. This provided labeled training images without manual annotation for each render."
      },
      {
        label: "Garment keypoint detection",
        detail: "Built a neural network to detect garment keypoints across poses. Trained with synthetic views to reduce reliance on labeled real images. The project tested a DenseNet121 backbone and validated model inference."
      },
      {
        label: "Vision-guided manipulation prototypes",
        detail: "Built exploratory cloth-folding prototypes in simulation. Used garment keypoints as inputs for manipulation planning. The prototypes let us study how learned landmarks could guide folding."
      }
    ],
    tags: ["Robotics", "Computer vision", "Blender", "Synthetic data", "Keypoint detection", "COCO annotations"]
  },
  "USC ISI · Artificial Intelligence & Complex Systems": {
    role: "Researcher",
    dates: "Oct 2026 – Present",
    location: "Los Angeles, CA",
    logo: "/media/logos/usc-aics.png",
    summary: "I study when simulated agents share false claims, including when they express uncertainty. I built an offline Gemma simulation with configurable networks, agent profiles, and claim seeding. It serves as a baseline for exploring whether agents can improve their decisions through recursive self-improvement (RSI).",
    bullets: [
      {
        label: "Experiment design and audit",
        detail: "Ran 384 simulations with 34 agents each. Audited 130,560 agent-round records against stored model responses. Built a dashboard to replay decisions and trace how messages moved through the network."
      },
      {
        label: "Forwarding and belief",
        detail: "Measured forwarding and belief separately in 96 conflicting-claim runs. The agent given the false counterclaim reported uncertainty every time. It still forwarded the claim in 85 runs."
      },
      {
        label: "Personality and reach",
        detail: "Compared one fixed draw of Big Five profiles with a no-profile condition. Mean false-claim reach was 46.0% with profiles and 24.6% without them. Reach was higher with profiles in 11 of 16 matched events."
      }
    ],
    tags: ["Gemma", "Multi-agent simulation", "Network analysis", "Experimental design", "Research dashboards"]
  }
};

function escapeExperienceText(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function renderExperienceCard(item) {
  const escape = escapeExperienceText;
  const logo = item.logo
    ? `<img src="${escape(item.logo)}" alt="" width="96" height="64" loading="lazy" draggable="false"/>`
    : escape(item.mark);
  const meta = [item.dates, item.location].filter(Boolean).map(escape).join(" · ");
  const points = item.bullets.map(point => {
    if (typeof point === "string") return `<li>${escape(point)}</li>`;
    return `<li><strong>${escape(point.label)}.</strong> ${escape(point.detail)}</li>`;
  }).join("");
  return `<article class="experience-deck-card" data-experience-card data-organization="${escape(item.organization)}">
    <div class="experience-deck-card-body">
      <header class="experience-deck-card-header">
        <div>
          <h4>${escape(item.role)}</h4>
          <p class="experience-deck-organization">${escape(item.organization)}</p>${meta ? `\n          <p class="experience-deck-meta">${meta}</p>` : ""}
        </div>
        <div class="experience-deck-logo" aria-hidden="true">${logo}</div>
      </header>
      <p class="experience-deck-summary">${escape(item.summary)}</p>${points ? `\n      <ul class="experience-deck-points">${points}</ul>` : ""}
      ${item.tags.length ? `<ul class="experience-deck-tags" aria-label="Technologies and methods">${item.tags.map(tag => `<li>${escape(tag)}</li>`).join("")}</ul>` : ""}
    </div>
  </article>`;
}

export function renderExperienceDeck(experiences) {
  const heading = "Software engineering across product, platform, and production AI."
    .split(" ").map(word => `<span class="scroll-reveal-word">${word}</span>`).join(" ");
  const byOrganization = new Map(experiences.map(item => [item.organization, item]));
  const groups = tracks.map(track => {
    const items = track.organizations.map(name => {
      const item = byOrganization.get(name);
      const update = cardUpdates[name];
      if (!item && !update) throw new Error("Missing experience entry: " + name);
      return { organization: name, ...item, ...update };
    });
    return { ...track, items };
  });

  return `<div class="section-frame">
    <div class="experience-deck-header">
      <div class="experience-intro">
        <p class="eyebrow">Experience</p>
        <h2 id="experience-heading" data-scroll-reveal="">${heading}</h2>
        <a href="/work/#experience">Full experience archive <span aria-hidden="true">↗</span></a>
      </div>
      <div class="experience-deck-category-control">
        <label class="experience-deck-switch-review" data-experience-switch-review hidden>
          <span>Preview switch style</span>
          <select aria-label="Preview switch style">
            ${switchStyles.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
          </select>
        </label>
        <fieldset class="experience-deck-switch" aria-label="Experience category" data-experience-switch hidden>
          ${groups.map(({id, label}, index) => `<label>
            <input type="radio" name="home-experience-track" value="${id}" aria-controls="experience-track-${id}"${index ? "" : " checked"}/>
            <span>${label}</span>
          </label>`).join("")}
        </fieldset>
      </div>
    </div>
    <div class="experience-deck-panels">
      ${groups.map(({id, label, items}) => `<section class="experience-deck-panel" id="experience-track-${id}" data-experience-track="${id}"
          aria-labelledby="experience-track-title-${id}">
        <h3 class="experience-deck-label" id="experience-track-title-${id}">${label}</h3>
        <div class="experience-deck-controls" data-experience-controls hidden>
          <output class="experience-deck-count" aria-live="polite" aria-atomic="true"></output>
          <div>
            <button type="button" class="experience-deck-spread" data-experience-spread aria-label="Spread ${label.toLowerCase()} cards" aria-pressed="false" aria-controls="experience-cards-${id}">Spread</button>
            <button type="button" data-experience-step="-1" aria-label="Previous ${label.toLowerCase()} card" aria-controls="experience-cards-${id}"><span aria-hidden="true">←</span></button>
            <button type="button" data-experience-step="1" aria-label="Next ${label.toLowerCase()} card" aria-controls="experience-cards-${id}"><span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div class="experience-deck-stack" id="experience-cards-${id}" data-experience-stack style="--deck-layers: ${items.length - 1}">
          ${items.map(renderExperienceCard).join("")}
        </div>
      </section>`).join("")}
    </div>
  </div>`;
}

function springEase() {
  const damping = .76;
  const rate = Math.PI * 3.4;
  const oscillation = rate * Math.sqrt(1 - damping * damping);
  const samples = Array.from({ length: 15 }, (_, index) => {
    const elapsed = index / 14 * .71;
    const envelope = Math.exp(-damping * rate * elapsed);
    return (1 - envelope * (Math.cos(oscillation * elapsed)
      + damping * rate / oscillation * Math.sin(oscillation * elapsed))).toFixed(4);
  });
  samples[14] = "1";
  const easing = "linear(" + samples.join(", ") + ")";
  return CSS.supports("animation-timing-function", easing) ? easing : "cubic-bezier(.16, 1, .3, 1)";
}

export function mountExperienceDeck(root) {
  if (!root) return;
  const abort = new AbortController();
  const options = { signal: abort.signal };
  const selector = root.querySelector("[data-experience-switch]");
  const panels = [...root.querySelectorAll("[data-experience-track]")];
  const controls = [...root.querySelectorAll("[data-experience-controls]")];
  const activePositions = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionByPanel = new Map(panels.map(panel => [panel, new Set()]));
  const visibleStacks = new Set();
  const enteredStacks = new WeakSet();
  const spring = springEase();
  let activeTrack;

  function stopMotion(panel) {
    const running = motionByPanel.get(panel);
    running.forEach(animation => animation.cancel());
    running.clear();
    const stack = panel.querySelector("[data-experience-stack]");
    delete stack.dataset.entering;
    delete stack.dataset.swapping;
    panel.querySelectorAll("[data-leaving]").forEach(card => { delete card.dataset.leaving; });
  }

  function play(panel, element, frames, timing) {
    const running = motionByPanel.get(panel);
    const animation = element.animate(frames, { fill: "backwards", ...timing });
    running.add(animation);
    animation.addEventListener("finish", () => {
      running.delete(animation);
      if (running.size) return;
      const stack = panel.querySelector("[data-experience-stack]");
      delete stack.dataset.entering;
      delete stack.dataset.swapping;
      panel.querySelectorAll("[data-leaving]").forEach(card => { delete card.dataset.leaving; });
    }, { once: true });
  }

  function completeIntro(stack) {
    enteredStacks.add(stack);
    delete stack.dataset.introPending;
  }

  function readCard(card) {
    const style = getComputedStyle(card);
    const displacement = style.translate === "none" ? "0px, 0px" : style.translate.split(" ").join(", ");
    const tilt = style.rotate === "none" ? "0deg" : style.rotate;
    const transform = style.transform === "none" ? "" : style.transform;
    return {
      transform: `translate(${displacement}) rotate(${tilt}) ${transform}`,
      layer: style.zIndex
    };
  }

  function moveCards(panel, cards, before, previous, index, swipe) {
    const stack = panel.querySelector("[data-experience-stack]");
    const swapping = index !== previous;
    const returning = swapping && (index + 1) % cards.length === previous && !swipe;
    const movingCard = cards[returning ? index : previous];
    const duration = swapping ? (swipe ? 600 : 660) : 370;
    const handoff = swipe ? .4 : .46;
    const after = cards.map(readCard);
    let outside;
    if (swapping) {
      // Project the card onto the throw vector. Clear the fanned edges before
      // changing layers, even when the user throws diagonally or past the deck.
      const { x, y, distance = 0, tilt = 0 } = swipe ?? { x: 0, y: 1 };
      const reach = Math.abs(x) * movingCard.offsetWidth + Math.abs(y) * movingCard.offsetHeight;
      const margin = stack.offsetWidth - movingCard.offsetWidth + 16;
      const travel = Math.max(distance + 12, reach + margin);
      outside = `translate3d(${x * travel}px, ${y * travel}px, 0) rotate(${tilt * .35}deg)`;
      if (!returning) movingCard.dataset.leaving = "true";
    }
    stack.dataset.swapping = "true";
    cards.forEach((card, cardIndex) => {
      const first = before[cardIndex];
      const last = after[cardIndex];
      if (swapping && card === movingCard) {
        // Change stacking order only after the travelling card has cleared the deck.
        play(panel, card, [
          { transform: first.transform, easing: swipe ? "cubic-bezier(.24, .45, .4, 1)" : "cubic-bezier(.4, 0, .36, 1)" },
          { transform: outside, offset: handoff, easing: spring },
          { transform: last.transform }
        ], { duration, easing: "linear" });
      } else {
        const delay = swapping ? Math.min(Number(card.dataset.depth) * 35, 95) : 0;
        play(panel, card, [{ transform: first.transform }, { transform: last.transform }], {
          duration: swapping ? 510 : duration, delay, easing: spring
        });
      }
      if (first.layer !== last.layer) {
        play(panel, card, [
          { zIndex: first.layer, offset: 0, easing: "steps(1, end)" },
          { zIndex: last.layer, offset: handoff },
          { zIndex: last.layer, offset: 1 }
        ], { duration, easing: "linear" });
      }
    });
  }

  function showCard(panel, position, { release, swipe } = {}) {
    const cards = [...panel.querySelectorAll("[data-experience-card]")];
    const index = (position % cards.length + cards.length) % cards.length;
    const previous = activePositions.get(panel);
    if (previous === index && !release) return;
    const stack = panel.querySelector("[data-experience-stack]");
    const before = previous !== undefined && !reducedMotion.matches ? cards.map(readCard) : undefined;
    stack.dataset.positioning = "true";
    release?.();
    stopMotion(panel);
    if (previous !== undefined) completeIntro(stack);
    activePositions.set(panel, index);
    cards.forEach((card, cardIndex) => {
      const depth = (cardIndex - index + cards.length) % cards.length;
      card.dataset.depth = depth;
      card.style.setProperty("--deck-depth", depth);
      card.querySelector(".experience-deck-card-body").inert = depth !== 0;
      if (depth) card.setAttribute("aria-hidden", "true");
      else card.removeAttribute("aria-hidden");
    });
    const count = panel.querySelector("output");
    count.textContent = `${index + 1} / ${cards.length}`;
    count.setAttribute("aria-label", `${cards[index].dataset.organization}. Card ${index + 1} of ${cards.length}`);

    if (before) moveCards(panel, cards, before, previous, index, swipe);
    delete stack.dataset.positioning;
  }

  function enterStack(stack) {
    const panel = stack.closest("[data-experience-track]");
    if (panel.inert || !visibleStacks.has(stack) || enteredStacks.has(stack) || reducedMotion.matches) return;
    stack.dataset.entering = "true";
    completeIntro(stack);
    stack.dataset.introduced = "true";
    const cards = [...stack.querySelectorAll('[data-experience-card]:not([data-depth="0"])')];
    const destinations = cards.map(card => getComputedStyle(card).transform);
    cards.forEach((card, index) => {
      play(panel, card, [
        { transform: "translate3d(0, 0, 0) rotate(0deg)" },
        { transform: destinations[index] }
      ], { duration: 710, delay: Number(card.dataset.depth) * 70, easing: spring });
    });
  }

  function selectTrack(id) {
    if (id === activeTrack) return;
    if (activeTrack !== undefined) root.dataset.trackMotion = "true";
    activeTrack = id;
    panels.forEach(panel => {
      panel.inert = panel.dataset.experienceTrack !== id;
      if (!panel.inert) enterStack(panel.querySelector("[data-experience-stack]"));
    });
  }

  const params = new URLSearchParams(window.location.search);
  const start = params.get("track") === "research" ? "research" : "engineering";
  const inputs = [...selector.querySelectorAll("input")];
  inputs.find(input => input.value === start).checked = true;

  function updatePreviewParam(name, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(name, value);
    window.history.replaceState(window.history.state, "", url);
  }

  const requestedStyle = params.get("switch");
  const initialStyle = switchStyles.some(([style]) => style === requestedStyle) ? requestedStyle : switchStyles[0][0];
  selector.dataset.switchStyle = initialStyle;
  if (params.get("switch-preview") === "1") {
    const review = root.querySelector("[data-experience-switch-review]");
    const picker = review.querySelector("select");
    picker.value = initialStyle;
    review.hidden = false;
    picker.addEventListener("change", () => {
      selector.dataset.switchStyle = picker.value;
      updatePreviewParam("switch", picker.value);
    }, options);
  }

  panels.forEach(panel => {
    showCard(panel, 0);
    panel.setAttribute("aria-roledescription", "carousel");
    const cards = [...panel.querySelectorAll("[data-experience-card]")];
    const step = amount => showCard(panel, activePositions.get(panel) + amount);
    const stack = panel.querySelector("[data-experience-stack]");
    const spread = panel.querySelector("[data-experience-spread]");
    spread.addEventListener("click", () => {
      const before = reducedMotion.matches ? undefined : cards.map(readCard);
      stack.dataset.positioning = "true";
      stopMotion(panel);
      completeIntro(stack);
      const expanded = spread.getAttribute("aria-pressed") !== "true";
      spread.setAttribute("aria-pressed", String(expanded));
      stack.dataset.spread = String(expanded);
      const index = activePositions.get(panel);
      if (before) moveCards(panel, cards, before, index, index);
      delete stack.dataset.positioning;
    }, options);
    const buttons = [...panel.querySelectorAll("[data-experience-step]")];
    buttons.forEach(button => {
      button.addEventListener("click", () => step(Number(button.dataset.experienceStep)), options);
    });
    panel.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }, options);

    let pointerStart;
    let dragFrame = 0;
    let suppressStackClick = false;
    function clearPointer() {
      cancelAnimationFrame(dragFrame);
      dragFrame = 0;
      const id = pointerStart?.id;
      pointerStart = undefined;
      if (id !== undefined && stack.hasPointerCapture(id)) stack.releasePointerCapture(id);
      delete stack.dataset.dragging;
      stack.style.removeProperty("--deck-drag-x");
      stack.style.removeProperty("--deck-drag-y");
      stack.style.removeProperty("--deck-drag-tilt");
      stack.style.removeProperty("--deck-drag-spread");
    }
    stack.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressStackClick = false;
      const front = cards[activePositions.get(panel)];
      if (event.target.closest("[data-experience-card]") !== front) return;
      pointerStart = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        time: event.timeStamp, dragging: false, dx: 0, dy: 0, tilt: 0,
        grabTouch: event.pointerType === "touch" && !event.target.closest(".experience-deck-card-header, .experience-deck-tags")
          ? undefined : true,
        limit: Math.max(42, Math.min(78, Math.min(front.offsetWidth, front.offsetHeight) * .12)),
        samples: [{ x: 0, y: 0, time: event.timeStamp }]
      };
      stack.setPointerCapture(event.pointerId);
    }, options);

    // A phone card can be taller than the screen. Keep ordinary reading scrolls
    // native, but let a vertical flick or a held drag grab the card anywhere.
    stack.addEventListener("touchmove", event => {
      const press = pointerStart;
      if (!press || event.touches.length !== 1 || !event.cancelable) return;
      if (press.grabTouch === undefined) {
        const touch = event.touches[0];
        const dx = touch.clientX - press.x;
        const dy = touch.clientY - press.y;
        const elapsed = event.timeStamp - press.time;
        press.grabTouch = Math.abs(dx) > Math.abs(dy) || elapsed > 200
          || Math.abs(dy) / Math.max(1, elapsed) > .75;
      }
      if (press.grabTouch) {
        event.preventDefault();
        if (!press.dragging) movePointer(press, event.touches[0], event.timeStamp);
      }
    }, { ...options, passive: false });

    stack.addEventListener("pointermove", event => {
      const press = pointerStart;
      if (press?.id === event.pointerId && press.grabTouch) movePointer(press, event, event.timeStamp);
    }, options);

    function movePointer(press, point, time) {
      const x = point.clientX - press.x;
      const y = point.clientY - press.y;
      if (!press.dragging) {
        if (Math.hypot(x, y) < 6) return;
        press.dragging = true;
        suppressStackClick = true;
        stack.dataset.dragging = "true";
      }
      press.dx = x;
      press.dy = y;
      press.tilt = Math.max(-6, Math.min(6, x * .028));
      press.samples.push({ x, y, time });
      while (press.samples.length > 2 && press.samples[1].time < time - 90) press.samples.shift();
      if (reducedMotion.matches) return;
      if (!dragFrame) dragFrame = requestAnimationFrame(() => {
        dragFrame = 0;
        stack.style.setProperty("--deck-drag-x", `${press.dx}px`);
        stack.style.setProperty("--deck-drag-y", `${press.dy}px`);
        stack.style.setProperty("--deck-drag-tilt", `${press.tilt}deg`);
        stack.style.setProperty("--deck-drag-spread", String(Math.min(.16, Math.hypot(press.dx, press.dy) / 650)));
      });
    }

    function releaseDrag(event) {
      const press = pointerStart;
      if (press?.id !== event.pointerId) return;
      if (!press.dragging) {
        clearPointer();
        return;
      }
      const x = event.clientX - press.x;
      const y = event.clientY - press.y;
      const distance = Math.hypot(x, y);
      const first = press.samples[0];
      const elapsed = Math.max(16, event.timeStamp - first.time);
      const velocity = Math.hypot(x - first.x, y - first.y) / elapsed;
      const fling = distance >= 16 && velocity > .7;
      const swap = event.type === "pointerup" && (distance >= press.limit || fling);
      // Direction only determines the flight path. Every throw rotates the queue once.
      const swipe = swap ? { x: x / distance, y: y / distance, distance, tilt: press.tilt } : null;
      showCard(panel, activePositions.get(panel) + (swap ? 1 : 0), { release: clearPointer, swipe });
    }
    stack.addEventListener("pointerup", releaseDrag, options);
    stack.addEventListener("pointercancel", releaseDrag, options);
    stack.addEventListener("lostpointercapture", event => {
      if (event.target === stack) releaseDrag(event);
    }, options);
    abort.signal.addEventListener("abort", clearPointer, { once: true });
    stack.addEventListener("click", event => {
      if (suppressStackClick) {
        suppressStackClick = false;
        return;
      }
      const card = event.target.closest("[data-experience-card]");
      const index = cards.indexOf(card);
      if (index >= 0 && index !== activePositions.get(panel)) showCard(panel, index);
    }, options);

    let lastHorizontalEvent = -Infinity;
    stack.addEventListener("wheel", event => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      if (!pointerStart && now - lastHorizontalEvent > 180) {
        showCard(panel, activePositions.get(panel) + 1, { swipe: { x: -Math.sign(event.deltaX), y: 0 } });
      }
      lastHorizontalEvent = now;
    }, { ...options, passive: false });
  });

  function changeTrack(id) {
    selectTrack(id);
    updatePreviewParam("track", id);
  }

  selector.addEventListener("change", event => changeTrack(event.target.value), options);
  let dragStart, suppressClickUntil = 0;
  const clearDrag = () => { dragStart = undefined; };

  selector.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClickUntil = 0;
    dragStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, options);
  selector.addEventListener("pointermove", event => {
    if (dragStart?.id !== event.pointerId) return;
    const x = event.clientX - dragStart.x;
    const y = event.clientY - dragStart.y;
    if (Math.abs(x) >= 12 && Math.abs(x) > Math.abs(y) && !selector.hasPointerCapture(event.pointerId)) {
      selector.setPointerCapture(event.pointerId);
    }
  }, options);
  selector.addEventListener("pointerup", event => {
    if (dragStart?.id !== event.pointerId) return;
    const x = event.clientX - dragStart.x;
    const y = event.clientY - dragStart.y;
    clearDrag();
    if (Math.abs(x) < 28 || Math.abs(x) <= Math.abs(y)) return;
    const selected = inputs[x > 0 ? 1 : 0];
    selected.checked = true;
    changeTrack(selected.value);
    suppressClickUntil = performance.now() + 400;
  }, options);
  selector.addEventListener("pointercancel", clearDrag, options);
  selector.addEventListener("click", event => {
    if (performance.now() < suppressClickUntil && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { ...options, capture: true });
  selectTrack(start);
  root.dataset.deckReady = "true";
  selector.hidden = false;
  controls.forEach(control => { control.hidden = false; });

  panels.forEach(panel => {
    const stack = panel.querySelector("[data-experience-stack]");
    if (!reducedMotion.matches && (panel.inert || stack.getBoundingClientRect().top > innerHeight - 30)) {
      stack.dataset.introPending = "true";
    } else completeIntro(stack);
  });

  const introObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        visibleStacks.add(entry.target);
        enterStack(entry.target);
      } else {
        visibleStacks.delete(entry.target);
        stopMotion(entry.target.closest("[data-experience-track]"));
      }
    });
  }, { rootMargin: "135px 0px", threshold: 0 });
  panels.forEach(panel => introObserver.observe(panel.querySelector("[data-experience-stack]")));
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      panels.forEach(panel => {
        stopMotion(panel);
        delete panel.querySelector("[data-experience-stack]").dataset.introPending;
      });
    }
    else visibleStacks.forEach(enterStack);
  }, options);
  return () => {
    introObserver.disconnect();
    panels.forEach(stopMotion);
    abort.abort();
  };
}
