let currentChampions = [];
let trophyHistory = [];
let managers = [];
let competitions = [];
let activeCompetition = "";

function trophyWord(count) {
  return count === 1 ? "trophy" : "trophies";
}

function setStatus(message) {
  const footerText = document.querySelector("footer p");
  if (footerText) footerText.textContent = message;
}

async function loadTrophyData() {
  try {
    const response = await fetch("data.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load data.json (${response.status})`);
    }
    return response.json();
  } catch (error) {
    if (window.TROPHY_DATA) {
      return window.TROPHY_DATA;
    }
    throw error;
  }
}

function applyData(data) {
  currentChampions = data.currentChampions || [];
  trophyHistory = data.trophyHistory || [];
  managers = data.managers || [];
  competitions = [...new Set(trophyHistory.map((record) => record.competition))];
  activeCompetition = competitions[0] || "";
}

function renderStats() {
  document.querySelector("#totalTrophies").textContent = trophyHistory.length;
  document.querySelector("#managerCount").textContent = managers.length;
  document.querySelector("#competitionCount").textContent = competitions.length;
  document.querySelector("#topManager").textContent = managers[0]?.manager || "-";
}

function renderCurrentChampions() {
  document.querySelector("#currentChampions").innerHTML = currentChampions
    .map(
      (item) => `
        <article class="champion-card">
          <div>
            <span class="cup-mark" aria-hidden="true">🏆</span>
            <h3>${item.competition}</h3>
          </div>
          <div>
            <strong>${item.champion}</strong>
            <p>${item.year} holder</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderHallOfFame() {
  document.querySelector("#podium").innerHTML = managers
    .slice(0, 3)
    .map(
      (item) => `
        <article class="manager-card">
          <span class="rank-pill">#${item.rank}</span>
          <h3>${item.manager}</h3>
          <p>${item.total} ${trophyWord(item.total)} - last lifted in ${item.lastYear}</p>
        </article>
      `,
    )
    .join("");

  document.querySelector("#hallRows").innerHTML = managers
    .map(
      (item) => `
        <tr>
          <td>#${item.rank}</td>
          <td>${item.manager}</td>
          <td>${item.total}</td>
          <td>${item.lastYear}</td>
        </tr>
      `,
    )
    .join("");
}

function renderCompetitionTabs() {
  document.querySelector("#competitionTabs").innerHTML = competitions
    .map(
      (competition) => `
        <button class="tab-button" type="button" role="tab" aria-selected="${competition === activeCompetition}">
          ${competition}
        </button>
      `,
    )
    .join("");

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCompetition = button.textContent.trim();
      renderCompetitionTabs();
      renderCompetitionPanel();
    });
  });
}

function renderCompetitionPanel() {
  const panel = document.querySelector("#competitionPanel");
  if (!activeCompetition) {
    panel.innerHTML = "";
    return;
  }

  const records = trophyHistory.filter((record) => record.competition === activeCompetition);
  const latest = records[0];

  panel.innerHTML = `
    <article class="competition-card">
      <h3>${activeCompetition}</h3>
      <p>Current holder: ${latest.winner} (${latest.year})</p>
      <div class="timeline">
        ${records
          .map(
            (record) => `
              <div class="timeline-item">
                <span>${record.year}</span>
                ${record.winner}
              </div>
            `,
          )
          .join("")}
      </div>
    </article>
  `;
}

function renderYearFilter() {
  const years = [...new Set(trophyHistory.map((record) => record.year))];
  document.querySelector("#yearFilter").innerHTML = [
    `<option value="all">All years</option>`,
    ...years.map((year) => `<option value="${year}">${year}</option>`),
  ].join("");
}

function renderHistory() {
  const query = document.querySelector("#searchInput").value.trim().toLowerCase();
  const year = document.querySelector("#yearFilter").value;

  const records = trophyHistory.filter((record) => {
    const matchesQuery = [record.competition, record.winner].some((value) =>
      value.toLowerCase().includes(query),
    );
    const matchesYear = year === "all" || String(record.year) === year;
    return matchesQuery && matchesYear;
  });

  document.querySelector("#historyRows").innerHTML = records
    .map(
      (record) => `
        <tr>
          <td>${record.year}</td>
          <td>${record.competition}</td>
          <td>${record.winner}</td>
        </tr>
      `,
    )
    .join("");
}

function renderAll() {
  renderStats();
  renderCurrentChampions();
  renderHallOfFame();
  renderCompetitionTabs();
  renderCompetitionPanel();
  renderYearFilter();
  renderHistory();
}

async function init() {
  try {
    const data = await loadTrophyData();
    applyData(data);
    renderAll();
    setStatus(`Built from ${data.sourceWorkbook || "the trophy cabinet workbook"}. Last updated ${data.lastUpdated || "recently"}.`);
  } catch (error) {
    setStatus("Could not load data.json. On GitHub Pages this should work automatically after the file is uploaded.");
    console.error(error);
  }

  document.querySelector("#searchInput").addEventListener("input", renderHistory);
  document.querySelector("#yearFilter").addEventListener("change", renderHistory);
}

init();
