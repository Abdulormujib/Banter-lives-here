const currentChampions = [
  { competition: "League", champion: "Denzel", year: 2025 },
  { competition: "H2H", champion: "Krul Intensions", year: 2025 },
  { competition: "Super Cup", champion: "Krul Intensions", year: 2025 },
  { competition: "Championship Cup", champion: "Diogoaaal", year: 2025 },
  { competition: "Empathy Cup", champion: "Jeshurun", year: 2026 },
  { competition: "Banter Shield", champion: "Denzel", year: 2025 },
  { competition: "Violence Cup", champion: "Bariga Boys", year: 2025 },
];

const trophyHistory = [
  { year: 2026, competition: "Empathy Cup", winner: "Jeshurun" },
  { year: 2025, competition: "League", winner: "Denzel" },
  { year: 2025, competition: "H2H", winner: "Krul Intensions" },
  { year: 2025, competition: "Super Cup", winner: "Krul Intensions" },
  { year: 2025, competition: "Championship Cup", winner: "Diogoaaal" },
  { year: 2025, competition: "Empathy Cup", winner: "Krul Intensions" },
  { year: 2025, competition: "Banter Shield", winner: "Denzel" },
  { year: 2025, competition: "Violence Cup", winner: "Bariga Boys" },
  { year: 2024, competition: "League", winner: "Pique Blinders" },
  { year: 2024, competition: "H2H", winner: "Pique Blinders" },
  { year: 2024, competition: "Super Cup", winner: "_Pedro" },
  { year: 2024, competition: "Championship Cup", winner: "_Pedro" },
  { year: 2024, competition: "Empathy Cup", winner: "Oke-Afa Galacticos" },
  { year: 2024, competition: "Banter Shield", winner: "Oke-Afa Galacticos" },
  { year: 2024, competition: "Violence Cup", winner: "Bariga Boys" },
  { year: 2023, competition: "League", winner: "Pique Blinders" },
  { year: 2023, competition: "H2H", winner: "Beekay Nation" },
  { year: 2023, competition: "Super Cup", winner: "_Pedro" },
  { year: 2023, competition: "Championship Cup", winner: "Peak Kerkez" },
  { year: 2023, competition: "Empathy Cup", winner: "_Pedro" },
  { year: 2023, competition: "Banter Shield", winner: "Beekay Nation" },
  { year: 2023, competition: "Violence Cup", winner: "SweetFantaDiallo" },
  { year: 2022, competition: "League", winner: "Denzel" },
  { year: 2022, competition: "H2H", winner: "switch FC" },
  { year: 2022, competition: "Super Cup", winner: "winners fc" },
  { year: 2022, competition: "Championship Cup", winner: "winners fc" },
  { year: 2022, competition: "Empathy Cup", winner: "Bond FC" },
  { year: 2022, competition: "Banter Shield", winner: "Denzel" },
  { year: 2021, competition: "League", winner: "Underground" },
  { year: 2021, competition: "H2H", winner: "Underground" },
  { year: 2021, competition: "Super Cup", winner: "Denzel" },
  { year: 2021, competition: "Championship Cup", winner: "Denzel" },
  { year: 2021, competition: "Banter Shield", winner: "BloodOnZidanesFloor" },
  { year: 2020, competition: "League", winner: "Bariga Boys" },
];

const managers = [
  { rank: 1, manager: "Denzel", total: 6, lastYear: 2025 },
  { rank: 2, manager: "_Pedro", total: 4, lastYear: 2024 },
  { rank: 3, manager: "Bariga Boys", total: 3, lastYear: 2025 },
  { rank: 3, manager: "Krul Intensions", total: 3, lastYear: 2025 },
  { rank: 3, manager: "Pique Blinders", total: 3, lastYear: 2024 },
  { rank: 6, manager: "Beekay Nation", total: 2, lastYear: 2023 },
  { rank: 6, manager: "Oke-Afa Galacticos", total: 2, lastYear: 2024 },
  { rank: 6, manager: "Underground", total: 2, lastYear: 2021 },
  { rank: 6, manager: "winners fc", total: 2, lastYear: 2022 },
  { rank: 10, manager: "BloodOnZidanesFloor", total: 1, lastYear: 2021 },
  { rank: 10, manager: "Bond FC", total: 1, lastYear: 2022 },
  { rank: 10, manager: "Diogoaaal", total: 1, lastYear: 2025 },
  { rank: 10, manager: "Jeshurun", total: 1, lastYear: 2026 },
  { rank: 10, manager: "Peak Kerkez", total: 1, lastYear: 2023 },
  { rank: 10, manager: "SweetFantaDiallo", total: 1, lastYear: 2023 },
  { rank: 10, manager: "switch FC", total: 1, lastYear: 2022 },
];

const competitions = [...new Set(trophyHistory.map((record) => record.competition))];
let activeCompetition = competitions[0];

function trophyWord(count) {
  return count === 1 ? "trophy" : "trophies";
}

function renderStats() {
  document.querySelector("#totalTrophies").textContent = trophyHistory.length;
  document.querySelector("#managerCount").textContent = managers.length;
  document.querySelector("#competitionCount").textContent = competitions.length;
  document.querySelector("#topManager").textContent = managers[0].manager;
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
  const records = trophyHistory.filter((record) => record.competition === activeCompetition);
  const latest = records[0];

  document.querySelector("#competitionPanel").innerHTML = `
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

function init() {
  renderStats();
  renderCurrentChampions();
  renderHallOfFame();
  renderCompetitionTabs();
  renderCompetitionPanel();
  renderYearFilter();
  renderHistory();

  document.querySelector("#searchInput").addEventListener("input", renderHistory);
  document.querySelector("#yearFilter").addEventListener("change", renderHistory);
}

init();
