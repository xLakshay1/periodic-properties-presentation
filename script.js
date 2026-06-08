Reveal.initialize({
  hash: true,
  controls: true,
  controlsTutorial: false,
  progress: true,
  slideNumber: "c/t",
  center: false,
  navigationMode: "linear",
  transition: "slide",
  backgroundTransition: "fade",
  width: 1440,
  height: 820,
  margin: 0.04,
});

const shellNames = ["K shell", "L shell", "M shell", "N shell"];

const elements = [
  {
    z: 1,
    symbol: "H",
    name: "Hydrogen",
    group: 1,
    period: 1,
    shells: [1],
    outer: 1,
    valency: 1,
    family: "Special non-metal",
    mass: 1,
    note: "Hydrogen is unusual: it can resemble both alkali metals and halogens in different situations.",
  },
  {
    z: 2,
    symbol: "He",
    name: "Helium",
    group: 18,
    period: 1,
    shells: [2],
    outer: 2,
    valency: 0,
    family: "Noble gas",
    mass: 4,
    note: "Helium is stable with a duplet, so its valency is effectively zero.",
  },
  {
    z: 3,
    symbol: "Li",
    name: "Lithium",
    group: 1,
    period: 2,
    shells: [2, 1],
    outer: 1,
    valency: 1,
    family: "Alkali metal",
    mass: 7,
    note: "Lithium loses one valence electron easily, so it commonly forms Li+.",
  },
  {
    z: 4,
    symbol: "Be",
    name: "Beryllium",
    group: 2,
    period: 2,
    shells: [2, 2],
    outer: 2,
    valency: 2,
    family: "Alkaline earth metal",
    mass: 9,
    note: "Beryllium has two electrons in the outer shell, which gives it valency 2.",
  },
  {
    z: 5,
    symbol: "B",
    name: "Boron",
    group: 13,
    period: 2,
    shells: [2, 3],
    outer: 3,
    valency: 3,
    family: "Metalloid",
    mass: 11,
    note: "Boron is placed near the metal to non-metal boundary and is often treated as a metalloid.",
  },
  {
    z: 6,
    symbol: "C",
    name: "Carbon",
    group: 14,
    period: 2,
    shells: [2, 4],
    outer: 4,
    valency: 4,
    family: "Non-metal",
    mass: 12,
    note: "Carbon shows valency 4 and forms a huge number of covalent compounds.",
  },
  {
    z: 7,
    symbol: "N",
    name: "Nitrogen",
    group: 15,
    period: 2,
    shells: [2, 5],
    outer: 5,
    valency: 3,
    family: "Non-metal",
    mass: 14,
    note: "Nitrogen needs three more electrons to complete its octet, so its common valency is 3.",
  },
  {
    z: 8,
    symbol: "O",
    name: "Oxygen",
    group: 16,
    period: 2,
    shells: [2, 6],
    outer: 6,
    valency: 2,
    family: "Non-metal",
    mass: 16,
    note: "Oxygen commonly shows valency 2 because it needs two electrons for a full octet.",
  },
  {
    z: 9,
    symbol: "F",
    name: "Fluorine",
    group: 17,
    period: 2,
    shells: [2, 7],
    outer: 7,
    valency: 1,
    family: "Halogen",
    mass: 19,
    note: "Fluorine is extremely electronegative and needs only one electron to complete its octet.",
  },
  {
    z: 10,
    symbol: "Ne",
    name: "Neon",
    group: 18,
    period: 2,
    shells: [2, 8],
    outer: 8,
    valency: 0,
    family: "Noble gas",
    mass: 20,
    note: "Neon has a complete octet, so it is very stable and mostly unreactive.",
  },
  {
    z: 11,
    symbol: "Na",
    name: "Sodium",
    group: 1,
    period: 3,
    shells: [2, 8, 1],
    outer: 1,
    valency: 1,
    family: "Alkali metal",
    mass: 23,
    note: "Sodium begins Period 3 and is a strong example of a metal that loses one electron readily.",
  },
  {
    z: 12,
    symbol: "Mg",
    name: "Magnesium",
    group: 2,
    period: 3,
    shells: [2, 8, 2],
    outer: 2,
    valency: 2,
    family: "Alkaline earth metal",
    mass: 24,
    note: "Magnesium has two valence electrons and commonly forms Mg2+ ions.",
  },
  {
    z: 13,
    symbol: "Al",
    name: "Aluminium",
    group: 13,
    period: 3,
    shells: [2, 8, 3],
    outer: 3,
    valency: 3,
    family: "Metal",
    mass: 27,
    note: "Aluminium sits toward the metallic side of Period 3 and commonly shows valency 3.",
  },
  {
    z: 14,
    symbol: "Si",
    name: "Silicon",
    group: 14,
    period: 3,
    shells: [2, 8, 4],
    outer: 4,
    valency: 4,
    family: "Metalloid",
    mass: 28,
    note: "Silicon is a metalloid and marks the shift toward non-metallic behavior in Period 3.",
  },
  {
    z: 15,
    symbol: "P",
    name: "Phosphorus",
    group: 15,
    period: 3,
    shells: [2, 8, 5],
    outer: 5,
    valency: 3,
    family: "Non-metal",
    mass: 31,
    note: "Phosphorus usually shows valency 3 in school-level periodicity discussion.",
  },
  {
    z: 16,
    symbol: "S",
    name: "Sulfur",
    group: 16,
    period: 3,
    shells: [2, 8, 6],
    outer: 6,
    valency: 2,
    family: "Non-metal",
    mass: 32,
    note: "Sulfur commonly shows valency 2 because it needs two electrons to complete the octet.",
  },
  {
    z: 17,
    symbol: "Cl",
    name: "Chlorine",
    group: 17,
    period: 3,
    shells: [2, 8, 7],
    outer: 7,
    valency: 1,
    family: "Halogen",
    mass: 35,
    note: "Chlorine is a classic halogen and needs one more electron to reach a complete octet.",
  },
  {
    z: 18,
    symbol: "Ar",
    name: "Argon",
    group: 18,
    period: 3,
    shells: [2, 8, 8],
    outer: 8,
    valency: 0,
    family: "Noble gas",
    mass: 40,
    note: "Argon ends Period 3 with a complete octet, which explains its very low reactivity.",
  },
  {
    z: 19,
    symbol: "K",
    name: "Potassium",
    group: 1,
    period: 4,
    shells: [2, 8, 8, 1],
    outer: 1,
    valency: 1,
    family: "Alkali metal",
    mass: 39,
    note: "Potassium has one outer electron farther from the nucleus than sodium, so it is even more reactive.",
  },
  {
    z: 20,
    symbol: "Ca",
    name: "Calcium",
    group: 2,
    period: 4,
    shells: [2, 8, 8, 2],
    outer: 2,
    valency: 2,
    family: "Alkaline earth metal",
    mass: 40,
    note: "Calcium belongs to Group 2 and commonly forms Ca2+ by losing two electrons.",
  },
];

const periodThree = ["Na", "Mg", "Al", "Si", "P", "S", "Cl"];

const trendData = {
  atomicSize: {
    label: "Atomic size",
    definition: "Atomic size is the distance from the nucleus to the outermost occupied shell.",
    across: "Across a period it decreases because nuclear pull increases while electrons still enter the same shell.",
    down: "Down a group it increases because new shells are added and the outer electrons move farther from the nucleus.",
    cause: "Effective nuclear charge tightens the atom across a period, while shell addition dominates down a group.",
    groupNote: "Group 1 example: Li < Na < K in atomic size.",
    exception: "The measured radius can vary by method, but the school-level trend direction remains the same.",
    values: [9.2, 8.3, 7.4, 6.2, 5.5, 4.8, 4.2],
  },
  metallicCharacter: {
    label: "Metallic character",
    definition: "Metallic character is the tendency to lose electrons and form positive ions.",
    across: "Across a period it decreases because atoms hold their electrons more tightly.",
    down: "Down a group it increases because larger atoms lose outer electrons more easily.",
    cause: "Large size and low effective pull make electron loss easier.",
    groupNote: "Alkali metals show this very clearly: reactivity rises down the group.",
    exception: "Metalloids like Si mark the transition zone between metallic and non-metallic behavior.",
    values: [9.5, 8.2, 7.2, 4.9, 3.2, 2.1, 1.4],
  },
  nonMetallicCharacter: {
    label: "Non-metallic character",
    definition: "Non-metallic character is the tendency to gain electrons or share them strongly in covalent bonding.",
    across: "Across a period it increases because atoms become smaller and pull electrons more strongly.",
    down: "Down a group it decreases because outer electrons are farther away and less strongly attracted.",
    cause: "Higher effective nuclear charge and smaller size favor electron gain or strong sharing.",
    groupNote: "Halogens are strong non-metals, and the tendency is strongest near fluorine and chlorine.",
    exception: "Noble gases are stable and therefore do not follow the same reactivity pattern.",
    values: [1.4, 2.2, 3.1, 5.2, 6.6, 7.9, 9.8],
  },
  ionisation: {
    label: "Ionization potential",
    definition: "Ionization potential is the minimum energy needed to remove the outermost electron from an isolated gaseous atom.",
    across: "Across a period it generally increases because electrons are held more tightly.",
    down: "Down a group it generally decreases because the outer electron is farther away and more shielded.",
    cause: "Distance and shielding reduce attraction down a group; stronger nuclear pull increases attraction across a period.",
    groupNote: "In Group 1, ionization potential falls from Li to Na to K.",
    exception: "Small school-level exceptions occur because half-filled and fully filled subshell arrangements can be relatively stable.",
    values: [2.4, 4.1, 3.4, 5.1, 6.8, 6.4, 9.2],
  },
  affinity: {
    label: "Electron affinity",
    definition: "Electron affinity describes the energy change when an isolated gaseous atom gains an electron.",
    across: "Across a period it usually becomes more favorable because atoms pull incoming electrons more strongly.",
    down: "Down a group it usually becomes less favorable because the added electron enters a more distant shell.",
    cause: "Small atoms with stronger nuclear pull attract an incoming electron more effectively.",
    groupNote: "Halogens show strong affinity because gaining one electron completes the octet.",
    exception: "Noble gases are stable and do not readily accept electrons in the same way.",
    values: [2.1, 1.0, 2.8, 4.4, 3.8, 7.2, 9.9],
  },
  electronegativity: {
    label: "Electronegativity",
    definition: "Electronegativity is the tendency of an atom in a bond to attract the shared pair of electrons toward itself.",
    across: "Across a period it increases because atoms become smaller and more strongly attractive.",
    down: "Down a group it decreases because the bonded electrons are farther from the nucleus.",
    cause: "Small size and strong effective nuclear charge increase pull on bonding electrons.",
    groupNote: "Fluorine is the strongest common example of electronegativity.",
    exception: "This is a bond concept, so it is not usually discussed the same way for inert noble gases.",
    values: [2.2, 3.0, 3.8, 5.0, 6.3, 7.9, 9.7],
  },
};

const quizQuestions = [
  {
    question: "The modern periodic table is arranged by increasing:",
    options: ["Atomic mass", "Atomic number", "Valency only", "Mass number"],
    answer: 1,
    explain: "Atomic number defines the identity of an element and fixes its correct position in the modern table.",
  },
  {
    question: "Why do periodic properties repeat?",
    options: [
      "Because all atoms have the same mass",
      "Because valence-shell electronic patterns repeat",
      "Because all groups have equal size",
      "Because neutrons always equal protons",
    ],
    answer: 1,
    explain: "The repetition comes from the repeating arrangement of outer-shell electrons.",
  },
  {
    question: "Across a period, atomic size generally:",
    options: ["Increases", "Stays constant", "Decreases", "Doubles"],
    answer: 2,
    explain: "Nuclear pull rises across the period while electrons are added to the same shell, so size decreases.",
  },
  {
    question: "An alkali metal usually has how many valence electrons?",
    options: ["1", "2", "7", "8"],
    answer: 0,
    explain: "Group 1 elements have one electron in the outermost shell.",
  },
];

function drawAxes(width, height, padding) {
  return `
    <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="rgba(255,255,255,0.22)" />
    <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="rgba(255,255,255,0.22)" />
  `;
}

function makePath(points) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
}

function getElementBySymbol(symbol) {
  return elements.find((element) => element.symbol === symbol);
}

function getPositionHint(index) {
  if (index === 0) return "left-edge starting point";
  if (index === periodThree.length - 1) return "right-edge example";
  return "middle comparison point";
}

function renderElementExplorer() {
  const chooser = document.getElementById("elementChooser");
  const detail = document.getElementById("elementDetail");
  const range = document.getElementById("elementRange");
  const rangeLabel = document.getElementById("elementRangeLabel");

  if (!chooser || !detail || !range || !rangeLabel) return;

  chooser.innerHTML = elements
    .map(
      (element) => `
        <button class="element-button ${Number(range.value) === element.z ? "active" : ""}" data-z="${element.z}">
          <span>${element.z}</span>
          <strong>${element.symbol}</strong>
        </button>
      `
    )
    .join("");

  const renderDetail = (atomicNumber) => {
    const element = elements.find((entry) => entry.z === atomicNumber);
    if (!element) return;

    range.value = String(element.z);
    rangeLabel.textContent = String(element.z);

    chooser.querySelectorAll(".element-button").forEach((button) => {
      button.classList.toggle("active", Number(button.dataset.z) === element.z);
    });

    detail.innerHTML = `
      <div class="element-header">
        <div>
          <p class="kicker">Selected element</p>
          <h3>${element.name}</h3>
          <p class="support-text top-zero">Symbol ${element.symbol} • Atomic number ${element.z}</p>
        </div>
        <div class="symbol-badge">${element.symbol}</div>
      </div>
      <div class="shell-visual">
        ${element.shells
          .map(
            (count, index) => `
              <div class="shell-ring">
                <span>${shellNames[index]}</span>
                <strong>${count}</strong>
                <small>electrons</small>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="stat-grid">
        <div class="stat-box"><span>Electronic configuration</span><strong>${element.shells.join(", ")}</strong></div>
        <div class="stat-box"><span>Valence electrons</span><strong>${element.outer}</strong></div>
        <div class="stat-box"><span>Valency</span><strong>${element.valency}</strong></div>
        <div class="stat-box"><span>Group / Period</span><strong>${element.group} / ${element.period}</strong></div>
        <div class="stat-box"><span>Family</span><strong>${element.family}</strong></div>
        <div class="stat-box"><span>Common mass number</span><strong>${element.mass}</strong></div>
      </div>
    `;
  };

  chooser.addEventListener("click", (event) => {
    const button = event.target.closest(".element-button");
    if (!button) return;
    renderDetail(Number(button.dataset.z));
  });

  range.addEventListener("input", () => renderDetail(Number(range.value)));
  renderDetail(Number(range.value));
}

function renderValencyChart() {
  const chart = document.getElementById("valencyChart");
  if (!chart) return;

  const width = 640;
  const height = 360;
  const padding = 44;
  const points = elements.map((element, index) => ({
    x: padding + (index / (elements.length - 1)) * (width - padding * 2),
    y: height - padding - (element.outer / 8) * (height - padding * 2),
    outer: element.outer,
    symbol: element.symbol,
  }));
  const path = makePath(points);

  chart.innerHTML = `
    ${drawAxes(width, height, padding)}
    <path d="${path}" fill="none" stroke="#79f7d4" stroke-width="4" stroke-linecap="round"></path>
    ${points
      .map(
        (point) => `
          <circle cx="${point.x}" cy="${point.y}" r="4.5" fill="${point.outer === 8 || point.outer === 2 ? "#ffd166" : "#6cc6ff"}"></circle>
          <text x="${point.x}" y="${height - 18}" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-size="9">${point.symbol}</text>
        `
      )
      .join("")}
    <text x="${padding}" y="24" fill="#f4f2ff" font-size="13" font-weight="700">Outer-shell electron count</text>
    <text x="${width - 140}" y="28" fill="rgba(255,255,255,0.72)" font-size="11">reset after noble gases</text>
  `;
}

function renderTrendLab() {
  const tabs = document.getElementById("trendTabs");
  const feature = document.getElementById("trendFeature");
  const chart = document.getElementById("trendChart");
  const range = document.getElementById("periodThreeRange");
  const label = document.getElementById("periodThreeLabel");

  if (!tabs || !feature || !chart || !range || !label) return;

  const keys = Object.keys(trendData);
  let activeKey = keys[0];

  tabs.innerHTML = keys
    .map(
      (key, index) => `
        <button class="${index === 0 ? "active" : ""}" data-trend="${key}">
          ${trendData[key].label}
        </button>
      `
    )
    .join("");

  const render = () => {
    const property = trendData[activeKey];
    const selectedIndex = Number(range.value);
    const selectedSymbol = periodThree[selectedIndex];
    const selectedElement = getElementBySymbol(selectedSymbol);
    const selectedValue = property.values[selectedIndex];

    label.textContent = selectedSymbol;

    feature.innerHTML = `
      <p class="kicker">Selected property</p>
      <h3>${property.label}</h3>
      <p class="support-text top-zero">${property.definition}</p>
      <div class="detail-grid">
        <div class="detail-box"><strong>Across a period</strong><p>${property.across}</p></div>
        <div class="detail-box"><strong>Down a group</strong><p>${property.down}</p></div>
        <div class="detail-box"><strong>Main cause</strong><p>${property.cause}</p></div>
        <div class="detail-box"><strong>Current focus</strong><p>${selectedElement.name} (${selectedSymbol}) is the ${getPositionHint(selectedIndex)} in Period 3. Group example: ${property.groupNote} Relative score: ${selectedValue.toFixed(1)} / 10.</p></div>
      </div>
    `;

    const width = 640;
    const height = 360;
    const padding = 48;
    const maxY = Math.max(...property.values) * 1.1;
    const columnWidth = (width - padding * 2) / property.values.length;

    chart.innerHTML = `
      ${drawAxes(width, height, padding)}
      ${property.values
        .map((value, index) => {
          const barHeight = (value / maxY) * (height - padding * 2);
          const x = padding + index * columnWidth + columnWidth * 0.18;
          const y = height - padding - barHeight;
          const fill = index === selectedIndex ? "#ffd166" : "url(#trendGradient)";
          const labelX = padding + index * columnWidth + columnWidth * 0.5;
          return `
            <rect x="${x}" y="${y}" width="${columnWidth * 0.64}" height="${barHeight}" rx="10" fill="${fill}"></rect>
            <text x="${labelX}" y="${height - 18}" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="12">${periodThree[index]}</text>
          `;
        })
        .join("")}
      <defs>
        <linearGradient id="trendGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#67b7ff"></stop>
          <stop offset="100%" stop-color="#79f7d4"></stop>
        </linearGradient>
      </defs>
      <text x="${padding}" y="24" fill="#f4f2ff" font-size="13" font-weight="700">${property.label} across Period 3</text>
    `;
  };

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    activeKey = button.dataset.trend;
    tabs.querySelectorAll("button").forEach((entry) => entry.classList.remove("active"));
    button.classList.add("active");
    render();
  });

  range.addEventListener("input", render);
  render();
}

function renderMassChart() {
  const chart = document.getElementById("massChart");
  if (!chart) return;

  const width = 640;
  const height = 380;
  const padding = 52;
  const maxMass = Math.max(...elements.map((element) => element.mass)) * 1.05;
  const toPoint = (entry) => ({
    x: padding + ((entry.z - 1) / (elements.length - 1)) * (width - padding * 2),
    y: height - padding - (entry.mass / maxMass) * (height - padding * 2),
  });

  const actualPoints = elements.map((element) => ({ ...element, ...toPoint(element) }));
  const actualPath = makePath(actualPoints);
  const approxPoints = elements.map((element) =>
    toPoint({ z: element.z, mass: Math.min(element.z * 2, maxMass) })
  );
  const approxPath = makePath(approxPoints);
  const labeledSymbols = new Set(["H", "He", "C", "O", "Na", "Ca"]);

  chart.innerHTML = `
    ${drawAxes(width, height, padding)}
    <path d="${approxPath}" fill="none" stroke="rgba(121,247,212,0.55)" stroke-width="3" stroke-dasharray="8 8"></path>
    <path d="${actualPath}" fill="none" stroke="#ffd166" stroke-width="4"></path>
    ${actualPoints
      .map(
        (point) => `
          <circle cx="${point.x}" cy="${point.y}" r="4.5" fill="#6cc6ff"></circle>
          ${
            labeledSymbols.has(point.symbol)
              ? `<text x="${point.x + 7}" y="${point.y - 8}" fill="#f4f2ff" font-size="11">${point.symbol}</text>`
              : ""
          }
        `
      )
      .join("")}
    <text x="${padding}" y="24" fill="#f4f2ff" font-size="13" font-weight="700">Common mass number versus atomic number</text>
    <text x="${width - 144}" y="46" fill="rgba(121,247,212,0.78)" font-size="11">Dashed line: A ≈ 2Z</text>
  `;
}

function renderQuiz() {
  const container = document.getElementById("quizGrid");
  if (!container) return;

  container.innerHTML = quizQuestions
    .map(
      (question, qIndex) => `
        <div class="quiz-card">
          <p class="kicker">Question ${qIndex + 1}</p>
          <h3>${question.question}</h3>
          <div class="quiz-options">
            ${question.options
              .map(
                (option, oIndex) => `
                  <button class="quiz-option" data-question="${qIndex}" data-option="${oIndex}">
                    ${option}
                  </button>
                `
              )
              .join("")}
          </div>
          <div class="quiz-feedback" id="quiz-feedback-${qIndex}"></div>
        </div>
      `
    )
    .join("");

  container.addEventListener("click", (event) => {
    const option = event.target.closest(".quiz-option");
    if (!option) return;

    const qIndex = Number(option.dataset.question);
    const oIndex = Number(option.dataset.option);
    const question = quizQuestions[qIndex];
    const feedback = document.getElementById(`quiz-feedback-${qIndex}`);

    container.querySelectorAll(`.quiz-option[data-question="${qIndex}"]`).forEach((button) => {
      button.classList.remove("correct", "wrong");
      if (Number(button.dataset.option) === question.answer) button.classList.add("correct");
      if (Number(button.dataset.option) === oIndex && oIndex !== question.answer) button.classList.add("wrong");
    });

    if (feedback) feedback.textContent = question.explain;
  });
}

renderElementExplorer();
renderValencyChart();
renderTrendLab();
renderMassChart();
renderQuiz();
