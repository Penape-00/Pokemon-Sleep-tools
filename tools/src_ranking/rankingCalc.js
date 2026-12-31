
// ==================================================
// ▼ ランキング用・性格補正取得
// ==================================================

function getRankingNatureModifiers(conditions) {

  let speed = 1.0;
  let ingredient = 1.0;

  // おてスピ補正
  if (conditions.natureUp === "speed") {
    speed = 0.9;
  }

  if (conditions.natureDown === "speed") {
    speed = 1.075;
  }

  // 食材確率補正
  if (conditions.natureUp === "ingredient") {
    ingredient = 1.1;
  }

  if (conditions.natureDown === "ingredient") {
    ingredient = 0.9;
  }

  return {
    speed,
    ingredient
  };
}

// ==================================================
// ▼ 1.1 ランキング用・標準おてつだい時間
// ==================================================

function calcRankingStandardHelpTime(
  baseHelpTime,
  conditions
) {

  // ---------------------------------------------
  // 1.1.1 レベル補正（Lv.60固定）
  // ---------------------------------------------
  const levelFactor = 1 - (60 - 1) * 0.002;

  // ---------------------------------------------
  // 1.1.2 性格補正
  // ---------------------------------------------
  const natureModifiers = getRankingNatureModifiers(conditions);
  const natureSpeed = natureModifiers.speed;

  // ---------------------------------------------
  // 1.1.3 おてつだいスピード補正
  // ---------------------------------------------
  let subskillBonus = 0;

  const subskillEffectMap = {
    speedS: 0.07,
    speedM: 0.14
  };

  const subskills = conditions.subskills ?? [];

  subskills.forEach(skill => {
    subskillBonus += subskillEffectMap[skill] || 0;
  });

  // 補正上限35%
  if (subskillBonus > 0.35) {
    subskillBonus = 0.35;
  }

  const subskillFactor = 1 - subskillBonus;

  // ---------------------------------------------
  // 1.1.4 最終計算（切り捨て）
  // ---------------------------------------------
  const result =
    baseHelpTime *
    levelFactor *
    natureSpeed *
    subskillFactor;

  return Math.floor(result);
}

// ==================================================
// ▼ 1.2 ランキング用・実おてつだい時間
// ==================================================

function calcRankingActualHelpTime(
  standardHelpTime,
  conditions
) {

  // ---------------------------------------------
  // 1.2.1 げんき補正（81%以上固定）
  // ---------------------------------------------
  const genkiFactor = 0.45;

  // ---------------------------------------------
  // 1.2.2 キャンプチケット補正
  // ---------------------------------------------
  const campFactor = conditions.campTicket
    ? 1 / 1.2
    : 1.0;

  // ---------------------------------------------
  // 1.2.3 最終計算（切り捨て）
  // ---------------------------------------------
  const result =
    standardHelpTime *
    genkiFactor *
    campFactor;

  return Math.floor(result);
}

// ==================================================
// ▼ 1.3 ランキング用・食材確率
// ==================================================
function calcRankingIngredientRate(baseIngRate, conditions) {

  // 性格補正
  const natureModifiers = getRankingNatureModifiers(conditions);
  const natureIngredient = natureModifiers.ingredient;

  // 食材確率サブスキル補正
  let subskillBonus = 0;

  const subskillEffectMap = {
    ingredientS: 0.18,
    ingredientM: 0.36
  };

  const subskills = conditions.subskills ?? [];

  subskills.forEach(skill => {
    subskillBonus += subskillEffectMap[skill] || 0;
  });

  // 最終計算
  const result =
    baseIngRate * natureIngredient * (1 + subskillBonus);

  return result;
}

// ==================================================
// ▼ 1.4 ランキング用・最大所持数
// ==================================================
function calcRankingMaxHold(baseMaxHold, conditions) {

  // 最大所持数サブスキル補正
  let subskillBonus = 0;

  const subskillEffectMap = {
    capacityS: 6,
    capacityM: 12,
    capacityL: 18
  };

  const subskills = conditions.subskills ?? [];

  subskills.forEach(skill => {
    subskillBonus += subskillEffectMap[skill] || 0;
  });

  // キャンプチケット補正
  const campFactor = conditions.campTicket ? 1.2 : 1.0;

  // 最終計算（切り上げ）
  const raw = (baseMaxHold + subskillBonus) * campFactor;

  return Math.ceil(raw);
}

// ==================================================
// ▼ 1.5 ランキング用・1回のおてつだいの期待獲得個数
// ==================================================
function calcRankingHelpGainExpected(mon, ingredientRate) {

  // ---------------------------------------------
  // STEP 1：きのみ個数
  // ---------------------------------------------
  let berryCount = 1;

  const tokui = mon.tokui;

  if (tokui === "きのみ" || tokui === "オール") {
    berryCount = 2;
  }

  // ---------------------------------------------
  // STEP 2：代表食材構成から食材個数を取得
  // ---------------------------------------------
  const slots = mon.maxIngredientConfig.slots;

  const ingredientCounts = [
    slots[0].countsByLevel[1],
    slots[1].countsByLevel[30],
    slots[2].countsByLevel[60]
  ];

  const ingredientExpected =
    ingredientCounts.reduce((sum, count) => sum + count, 0)
    / ingredientCounts.length;

  // ---------------------------------------------
  // STEP 3：合成期待個数
  // ---------------------------------------------
  const expectedGain =
    (1 - ingredientRate) * berryCount +
    ingredientRate * ingredientExpected;

  return {
    expectedGain,
    berryCount,
    ingredientExpected
  };
}

// ==================================================
// ▼ 1.6 最大所持数に到達するまでの期待おてつだい回数
// ==================================================
function calcRankingReachMaxHoldCount(
  maxHold,
  helpGainExpected
) {
  if (helpGainExpected <= 0) return Infinity;

  return maxHold / helpGainExpected;
}

// ==================================================
// ▼ 1.7 1日を通じたおてつだい回数（有効 / 無効）
// ==================================================
function calcRankingHelpCounts(
  actualHelpTime,
  reachMaxHoldCount
) {

  // 基本時間（秒）
  const DAY_SEC = 15.5 * 3600;
  const SLEEP_SEC = 8.5 * 3600;
  const TOTAL_SEC = 24 * 3600;

  // 日中・睡眠中・総おてつだい回数
  const dayCount = DAY_SEC / actualHelpTime;
  const sleepCount = SLEEP_SEC / actualHelpTime;
  const totalCount = TOTAL_SEC / actualHelpTime;

  // 睡眠中に最大所持数へ到達するか判定
  let effectiveCount = 0;
  let ineffectiveCount = 0;

  if (sleepCount >= reachMaxHoldCount) {
    effectiveCount = dayCount + reachMaxHoldCount;
    ineffectiveCount = totalCount - effectiveCount;
  } else {
    effectiveCount = totalCount;
    ineffectiveCount = 0;
  }

  return {
    dayCount,
    sleepCount,
    totalCount,
    effectiveCount,
    ineffectiveCount
  };
}

// ==================================================
// ▼ 1.8 ランキング用・各食材の総個数・総エナジー
// ==================================================
function calcRankingIngredientTotals(
  mon,
  ingredientCount,
  ingredientData
) {

  // ---------------------------------------------
  // STEP 1：代表食材構成を取得
  // ---------------------------------------------
  const slots = mon.maxIngredientConfig?.slots;

  if (!slots || slots.length !== 3) {
    return [];
  }

  // ---------------------------------------------
  // STEP 2：各スロットの食材情報を取得
  // ---------------------------------------------
  const slotLevels = [1, 30, 60];

  const unlocked = slots.map((ingredient, index) => ({
    name: ingredient.name,
    count: ingredient.countsByLevel[slotLevels[index]]
  }));

  // ---------------------------------------------
  // STEP 3：食材名ごとに合算
  // ---------------------------------------------
  const merged = {};

  unlocked.forEach(slot => {

    const ratio = 1 / unlocked.length;

    const totalCount =
      ingredientCount * ratio * slot.count;

    if (!merged[slot.name]) {
      merged[slot.name] = {
        name: slot.name,
        totalCount: 0,
        totalEnergy: 0,
        image: ingredientData[slot.name]?.image || "",
        energyOne: ingredientData[slot.name]?.energy || 0
      };
    }

    merged[slot.name].totalCount += totalCount;

    merged[slot.name].totalEnergy +=
      totalCount * merged[slot.name].energyOne;
  });

  return Object.values(merged);
}
