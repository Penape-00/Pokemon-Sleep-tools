/* ==========================================================
   共通データ取得
========================================================== */

// EXPテーブル取得
function getExpTableForPokemon() {
  const select = document.getElementById("pokemonSelect");
  const multiplier = Number(select.options[select.selectedIndex]?.dataset?.multiplier) || 1.0;

  const tableMap = {
    1.5: expTables.x1_5,
    1.8: expTables.x1_8,
    2.2: expTables.x2_2
  };

  return tableMap[multiplier] || expTables.base;
}

// 性格補正取得
function getNatureBonus() {
  const select = document.getElementById("natureSelect");

  return Number(
    select.options[select.selectedIndex]?.dataset?.bonus
  ) || 1.0;
}

/* ==========================================================
   セレクト生成
========================================================== */

// 共通 optgroup セレクト生成
function populateGroupedSelect(
  selectId,
  groups,
  defaultLabel,
  datasetKey,
  defaultValue
) {
  const select = document.getElementById(selectId);
  select.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "other";
  defaultOption.textContent = defaultLabel;
  defaultOption.dataset[datasetKey] = defaultValue;

  select.appendChild(defaultOption);

  Object.keys(groups).forEach(groupName => {

    if (groupName === "single") return;

    const optgroup = document.createElement("optgroup");
    optgroup.label = groupName;

    (groups[groupName] || []).forEach(item => {

      const option = document.createElement("option");

      option.value = item.value;
      option.textContent = item.label;
      option.dataset[datasetKey] =
        item[datasetKey];

      optgroup.appendChild(option);
    });

    select.appendChild(optgroup);
  });
}

// ポケモン生成
function populatePokemonSelect() {
  populateGroupedSelect(
    "pokemonSelect",
    pokemonGroups,
    "その他",
    "multiplier",
    1.0
  );
}

// 性格生成
function populateNatureSelect() {
  populateGroupedSelect(
    "natureSelect",
    natureGroups,
    "その他",
    "bonus",
    1.0
  );
}

/* ==========================================================
   目標レベル制御
========================================================== */

function setupTargetLevelControl() {

  const select = document.getElementById("targetLevelSelect");
  const input = document.getElementById("targetLevel");

  function syncTargetLevelInput() {

    const isCustom =
      select.value === "custom";

    input.style.display =
      isCustom ? "block" : "none";

    input.disabled = !isCustom;

    if (!isCustom) {
      input.value = select.value;
    } else {
      input.focus();
    }
  }

  select.addEventListener(
    "change",
    syncTargetLevelInput
  );

  syncTargetLevelInput();
}

function getTargetLevel() {

  const select = document.getElementById("targetLevelSelect");
  const input = document.getElementById("targetLevel");

  if (select.value !== "custom") {
    return Number(select.value);
  }

  const level = Number(input.value);

  if (!Number.isFinite(level)) {
    return null;
  }

  return Math.max(
    1,
    Math.min(70, Math.floor(level))
  );
}

/* ==========================================================
   共通データ取得
========================================================== */

function getBaseInputData() {
  return {
    currentLv: Number(document.getElementById("currentLevel").value),
    remainingExp: Number(document.getElementById("currentExp").value || 0),
    targetLv: getTargetLevel(),
    natureBonus: getNatureBonus(),
    table: getExpTableForPokemon()
  };
}

/* ==========================================================
   EXP自動入力
========================================================== */

function updateRemainingExp() {
  const level = Number(document.getElementById("currentLevel").value);
  const table = getExpTableForPokemon();
  document.getElementById("currentExp").value = table[level] ?? 0;
}

/* ==========================================================
   モード切り替え
========================================================== */

function getSelectedMode() {
  const activeButton =
    document.querySelector(".mode-buttons button.active");

  return activeButton?.dataset.mode || "candy";
}

function switchMode(mode) {

  document
    .querySelectorAll(".mode-buttons button")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.mode === mode
      );
    });

  document
    .querySelectorAll(".mode-panel")
    .forEach(panel => {
      panel.style.display =
        panel.id === `mode-${mode}`
          ? "block"
          : "none";
    });
}

function setupModeButtons() {

  document
    .querySelectorAll(".mode-buttons button")
    .forEach(button => {

      button.addEventListener("click", () => {
        switchMode(button.dataset.mode);
      });

    });
}

/* ==========================================================
   アメEXP計算
========================================================== */

function getBaseCandyExp(level) {

  if (level <= 24) return 40;
  if (level <= 29) return 35;

  return 25;
}

function getCandyExp(level, natureBonus) {
  return Math.round(
    getBaseCandyExp(level) * natureBonus
  );
}

function applyCandyBoost(exp, boostType) {

  const boostMap = {
    none: 1,
    mini: 2,
    full: 2
  };

  return exp * (boostMap[boostType] || 1);
}

function getCandyExpPerUse(
  level,
  natureBonus,
  boostType
) {
  return applyCandyBoost(
    getCandyExp(level, natureBonus),
    boostType
  );
}

function getCandyShardCost(
  level,
  boostType
) {

  let shardCost =
    shardTable[level] ?? 0;

  if (boostType === "mini") {
    shardCost *= 4;
  }

  if (boostType === "full") {
    shardCost *= 5;
  }

  return shardCost;
}

/* ==========================================================
   アメ進行シミュレーション
========================================================== */

function simulateCandyProgress(
  currentLv,
  remainingExp,
  targetLv,
  natureBonus,
  candyBoost
) {

  const table =
    getExpTableForPokemon();

  let level = currentLv;
  let expLeft = remainingExp;

  let candyCount = 0;
  let shardTotal = 0;
  let cumulativeExp = remainingExp;

  const breakdown = [];

  while (level < targetLv) {

    const candyExp =
      getCandyExpPerUse(
        level,
        natureBonus,
        candyBoost
      );

    const shardCost =
      getCandyShardCost(
        level,
        candyBoost
      );

    expLeft -= candyExp;

    candyCount++;
    shardTotal += shardCost;

    if (expLeft > 0) {
      continue;
    }

    // 最初のレベルだけ currentExp を使用
    if (level !== currentLv) {
      cumulativeExp += table[level] ?? 0;
    }

    level++;

    breakdown.push({
      levelToReach: level,
      candySoFar: candyCount,
      shardsSoFar: shardTotal,
      cumulativeExp
    });

    if (level >= targetLv) {
      break;
    }

    const overflow =
      Math.abs(expLeft);

    expLeft =
      (table[level] ?? 0) - overflow;
  }

  return { totalCandy: candyCount, totalShards: shardTotal, breakdown };
}

/* ==========================================================
   おひるね島計算
========================================================== */

function calculateNapDays(requiredExp, dailyExp) {
  const halfExpLimit = dailyExp * 3;
  const sevenDayLimit = dailyExp * 7;

  if (requiredExp <= halfExpLimit) {
    return Math.ceil(requiredExp / (dailyExp / 2));
  }

  if (requiredExp <= sevenDayLimit) {
    return 7;
  }

  return Math.ceil(requiredExp / dailyExp);
}

function calculateNapMode(currentLv, remainingExp, targetLv, natureBonus, ticketOn) {
  const table = getExpTableForPokemon();

  let totalExp = remainingExp;
  for (let lv = currentLv + 1; lv < targetLv; lv++) {
    totalExp += table[lv] ?? 0;
  }

  const dailyExp = (150 + (ticketOn ? 450 : 0)) * (natureBonus > 1 ? natureBonus : 1.0);
  const days = calculateNapDays(totalExp, dailyExp);

  let cumulativeExp = remainingExp;
  const breakdown = [];

  for (let lv = currentLv; lv < targetLv; lv++) {
    if (lv !== currentLv) {
      cumulativeExp += table[lv] ?? 0;
    }

    breakdown.push({
      levelToReach: lv + 1,
      cumulativeExp,
      days: calculateNapDays(cumulativeExp, dailyExp)
    });
  }

  return { totalExp, days, breakdown };
}

/* ==========================================================
   睡眠計算
========================================================== */

function calculateSleepMode(currentLv, remainingExp, targetLv, natureBonus, sleepExp, sleepBonus) {
  const table = getExpTableForPokemon();

  let totalExp = remainingExp;
  for (let lv = currentLv + 1; lv < targetLv; lv++) {
    totalExp += table[lv] ?? 0;
  }

  const sleepExpPerDay = Math.round(
    sleepExp * (1 + sleepBonus * 0.14) * natureBonus
  );

  const days =
    sleepExpPerDay > 0
      ? `${Math.ceil(totalExp / sleepExpPerDay)}日`
      : "計算不可（睡眠EXPが0）";

  let cumulativeExp = remainingExp;
  const breakdown = [];

  for (let lv = currentLv; lv < targetLv; lv++) {
    if (lv !== currentLv) {
      cumulativeExp += table[lv] ?? 0;
    }

    breakdown.push({
      levelToReach: lv + 1,
      cumulativeExp,
      days:
        sleepExpPerDay > 0
          ? `${Math.ceil(cumulativeExp / sleepExpPerDay)}日`
          : "計算不可"
    });
  }

  return { totalExp, days, breakdown };
}

/* ==========================================================
   結果表示
========================================================== */

function showResults(html) {
  document.getElementById("resultTable").innerHTML = html;
  document.getElementById("resultNote").style.display = "block";

  const resultsSection =
    document.getElementById("resultsSection");

  const wasHidden =
    resultsSection.style.display === "none";

  resultsSection.style.display = "block";

  if (wasHidden) {
    resultsSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

/* ==========================================================
   Breakdown表示
========================================================== */

function renderCandyBreakdown(breakdown) {

  if (!breakdown?.length) {
    hideBreakdown();
    return;
  }

  const container =
    document.getElementById("breakdownContainer");

  const details =
    document.getElementById("breakdownDetails");

  let html = `
    <table class="breakdown-table">
      <tr>
        <th>到達レベル</th>
        <th>アメ数</th>
        <th>ゆめのかけら</th>
        <th>累計EXP</th>
      </tr>
  `;

  breakdown.forEach(row => {
    html += `
      <tr>
        <td>${row.levelToReach}</td>
        <td>${row.candySoFar}</td>
        <td>${row.shardsSoFar}</td>
        <td>${row.cumulativeExp}</td>
      </tr>
    `;
  });

  html += "</table>";

  container.innerHTML = html;
  details.style.display = "block";
  details.open = false;
}

function renderSimpleBreakdown(breakdown) {

  if (!breakdown?.length) {
    hideBreakdown();
    return;
  }

  const container =
    document.getElementById("breakdownContainer");

  const details =
    document.getElementById("breakdownDetails");

  let html = `
    <table class="breakdown-table">
      <tr>
        <th>到達レベル</th>
        <th>累計EXP</th>
        <th>日数</th>
      </tr>
  `;

  breakdown.forEach(row => {
    html += `
      <tr>
        <td>${row.levelToReach}</td>
        <td>${row.cumulativeExp}</td>
        <td>${row.days}</td>
      </tr>
    `;
  });

  html += "</table>";

  container.innerHTML = html;
  details.style.display = "block";
  details.open = false;
}

function hideBreakdown() {
  document.getElementById("breakdownContainer").innerHTML = "";
  document.getElementById("breakdownDetails").style.display = "none";
}

/* ==========================================================
   結果グリッド生成
========================================================== */

function createResultGrid(items) {
  return `
    <div class="result-grid">
      ${items.map(item => `
        <div class="result-label">${item.label}</div>
        <div class="result-value ${item.className || ""}">
          ${item.value}
        </div>
      `).join("")}
    </div>
  `;
}

/* ==========================================================
   メイン計算
========================================================== */

function calculateExp() {

  const {
    currentLv,
    remainingExp,
    targetLv,
    natureBonus,
    table
  } = getBaseInputData();

  if (!targetLv) {
    alert("目標レベルを正しく入力してください。");
    return;
  }

  if (currentLv >= targetLv) {
    document.getElementById("resultTable").innerHTML =
      "エラー：現在のレベルが目標レベル以上です。";

    document.getElementById("resultNote").style.display = "none";
    hideBreakdown();
    return;
  }

  const mode = getSelectedMode();

  let html = "";

  /* ----------------------------------------------------------
     アメモード
  ---------------------------------------------------------- */

  if (mode === "candy") {

    const candyBoost =
      document.getElementById("candyBoost").value;

    let totalExp = remainingExp;

    for (let lv = currentLv + 1; lv < targetLv; lv++) {
      totalExp += table[lv] ?? 0;
    }

    const sim = simulateCandyProgress(
      currentLv,
      remainingExp,
      targetLv,
      natureBonus,
      candyBoost
    );

    const candyCount = sim.totalCandy;
    const shardTotal = sim.totalShards;

    const ownedCandyRaw =
      document.getElementById("ownedCandy")?.value;

    const ownedShardsRaw =
      document.getElementById("ownedShards")?.value;

    const ownedCandy =
      ownedCandyRaw === "" || ownedCandyRaw == null
        ? null
        : Math.max(0, Math.floor(Number(ownedCandyRaw)));

    const ownedShards =
      ownedShardsRaw === "" || ownedShardsRaw == null
        ? null
        : Math.max(0, Math.floor(Number(ownedShardsRaw)));

    const resultItems = [
      {
        label: "EXP合計",
        value: totalExp
      },
      {
        label: "アメ数",
        value: `${candyCount} 個`
      }
    ];

    if (ownedCandy !== null) {

      const diff = ownedCandy - candyCount;

      resultItems.push({
        label: diff >= 0 ? "アメの残り" : "アメの不足",
        value: `${Math.abs(diff)} 個`,
        className:
          diff >= 0
            ? "status-positive"
            : "status-negative"
      });
    }

    resultItems.push({
      label: "ゆめのかけら",
      value: `${shardTotal} 個`
    });

    if (ownedShards !== null) {

      const diff = ownedShards - shardTotal;

      resultItems.push({
        label:
          diff >= 0
            ? "ゆめのかけらの残り"
            : "ゆめのかけらの不足",

        value: `${Math.abs(diff)} 個`,

        className:
          diff >= 0
            ? "status-positive"
            : "status-negative"
      });
    }

    html = createResultGrid(resultItems);

    if (sim.breakdown?.length) {
      renderCandyBreakdown(sim.breakdown);
    } else {
      hideBreakdown();
    }
  }

  /* ----------------------------------------------------------
     睡眠モード
  ---------------------------------------------------------- */

  else if (mode === "sleep") {

    const sleepExp =
      Number(document.getElementById("sleepExp").value || 0);

    const sleepBonus =
      Number(document.getElementById("sleepBonus")?.value || 0);

    const res = calculateSleepMode(
      currentLv,
      remainingExp,
      targetLv,
      natureBonus,
      sleepExp,
      sleepBonus
    );

    html = createResultGrid([
      {
        label: "EXP合計",
        value: res.totalExp
      },
      {
        label: "日数（睡眠）",
        value: res.days
      }
    ]);

    if (res.breakdown?.length) {
      renderSimpleBreakdown(res.breakdown);
    } else {
      hideBreakdown();
    }
  }

  /* ----------------------------------------------------------
     おひるね島
  ---------------------------------------------------------- */

  else if (mode === "nap") {

    const ticketOn =
      document.getElementById("napRelaxTicket").checked;

    const res = calculateNapMode(
      currentLv,
      remainingExp,
      targetLv,
      natureBonus,
      ticketOn
    );

    html = createResultGrid([
      {
        label: "EXP合計",
        value: res.totalExp
      },
      {
        label: "日数（おひるね島）",
        value: `${res.days}日`
      }
    ]);

    if (res.breakdown?.length) {
      renderSimpleBreakdown(res.breakdown);
    } else {
      hideBreakdown();
    }
  }

  showResults(html);
}

/* ==========================================================
   入力クリア
========================================================== */

function clearInputs() {

  const resetValues = {
    currentLevel: 15,
    targetLevel: 60,
    targetLevelSelect: "60",
    currentExp: "",
    sleepExp: 100,
    sleepBonus: 0,
    candyBoost: "none",
    ownedCandy: "",
    ownedShards: ""
  };

  Object.entries(resetValues).forEach(([id, value]) => {
    document.getElementById(id).value = value;
  });

  document.getElementById("napRelaxTicket").checked = false;

  updateRemainingExp();

  document.getElementById("resultsSection").style.display = "none";
  document.getElementById("resultNote").style.display = "none";
  document.getElementById("resultTable").innerHTML = "";

  hideBreakdown();

  switchMode("candy");
}

/* ==========================================================
   メニュー制御
========================================================== */

function setupMenuToggle() {

  const menuBtn = document.getElementById("menu-button");
  const sideMenu = document.getElementById("side-menu");
  const overlay = document.getElementById("overlay");

  menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("open");
    overlay.classList.add("show");
  });

  overlay.addEventListener("click", () => {
    sideMenu.classList.remove("open");
    overlay.classList.remove("show");
  });
}

/* ==========================================================
   初期化
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  populatePokemonSelect();
  populateNatureSelect();

  setupTargetLevelControl();
  setupModeButtons();
  setupMenuToggle();

  updateRemainingExp();

  document
    .getElementById("currentLevel")
    .addEventListener("input", updateRemainingExp);

  document
    .getElementById("pokemonSelect")
    .addEventListener("change", updateRemainingExp);

  document
    .getElementById("calcButton")
    .addEventListener("click", calculateExp);

  document
    .getElementById("clearButton")
    .addEventListener("click", clearInputs);
});
