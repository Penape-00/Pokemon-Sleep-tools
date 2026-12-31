// ==================================================
// ▼ ランキング条件設定
// ==================================================

function getDefaultRankingConditions() {
  return {
    natureUp: "none",
    natureDown: "none",

    subskills: [],

    campTicket: false
  };
}

let appliedRankingConditions = getDefaultRankingConditions();

// ==================================================
// ▼ 条件設定の初期化
// ==================================================

function setupRankingConditions() {

  const clearButton = document.getElementById("clearConditionBtn");
  const applyButton = document.getElementById("applyConditionBtn");

  if (!clearButton || !applyButton) return;

  clearButton.addEventListener("click", () => {
    clearRankingConditions();
  });

  applyButton.addEventListener("click", () => {
    applyRankingConditions();
  });

  // サブスキルは最大3つまで
  document.querySelectorAll('input[name="subskill"]').forEach(input => {
    input.addEventListener("change", () => {

      const checkedSkills = document.querySelectorAll(
        'input[name="subskill"]:checked'
      );

      if (checkedSkills.length > 3) {
        input.checked = false;
      }

    });
  });
}

// ==================================================
// ▼ 条件を初期状態に戻す
// ==================================================

function clearRankingConditions() {

  // ① 入力欄を初期値に戻す
  document.querySelectorAll('input[name="natureUp"][value="none"]')
    .forEach(input => input.checked = true);

  document.querySelectorAll('input[name="natureDown"][value="none"]')
    .forEach(input => input.checked = true);

  document.querySelectorAll('input[name="subskill"]')
    .forEach(input => input.checked = false);

  document.getElementById("campTicket").checked = false;

  // ② 適用済み条件も初期値に戻す
  appliedRankingConditions = getDefaultRankingConditions();

  // ③ 初期条件でランキングを再計算
  if (currentSelectedIngredient) {
    pickupPokemon(currentSelectedIngredient);
  }
}

// ==================================================
// ▼ 現在の入力内容を取得
// ==================================================

function getCurrentRankingConditions() {

  let natureUp = document.querySelector(
    'input[name="natureUp"]:checked'
  )?.value ?? "none";

  let natureDown = document.querySelector(
    'input[name="natureDown"]:checked'
  )?.value ?? "none";

  if (natureUp !== "none" && natureUp === natureDown) {
    natureUp = "none";
    natureDown = "none";
  }

  const subskills = Array.from(
    document.querySelectorAll(
      'input[name="subskill"]:checked'
    )
  ).map(input => input.value);

  const campTicket = document.getElementById(
    "campTicket"
  ).checked;

  return {
    natureUp,
    natureDown,
    subskills,
    campTicket
  };
}

// ==================================================
// ▼ 条件を適用
// ==================================================

function applyRankingConditions() {

  // 現在の入力内容を適用済み条件として保存
  appliedRankingConditions = getCurrentRankingConditions();

  // 食材が選択済みならランキングを再計算
  if (currentSelectedIngredient) {
    pickupPokemon(currentSelectedIngredient);
  }
}

// ==================================================
// ▼ 適用済み条件を取得
// ==================================================

function getAppliedRankingConditions() {
  return appliedRankingConditions;
}
