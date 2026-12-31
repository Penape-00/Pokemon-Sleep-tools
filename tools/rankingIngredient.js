// ==================================================
// ▼ Step 2-2 食材解放レベル判定
// ==================================================

function getIngredientUnlockLevel(ingredient) {

  const counts = ingredient.countsByLevel;

  if (counts[1] !== undefined) { return 1; }
  if (counts[30] !== undefined) { return 30; }
  if (counts[60] !== undefined) { return 60; }

  return null;
}

// ==================================================
// ▼ Step 2-3-1 Lv.1枠候補抽出
// ==================================================

function getLevel1Candidates(mon) {

  return mon.ingredients.filter(ingredient =>
    ingredient.countsByLevel[1] !== undefined
  );
}

// ==================================================
// ▼ Step 2-3-2 Lv.30枠候補抽出
// ==================================================

function getLevel30Candidates(mon) {

  return mon.ingredients.filter(ingredient =>
    ingredient.countsByLevel[30] !== undefined
  );
}

// ==================================================
// ▼ Step 2-4 代表食材選定
// ==================================================

function selectRepresentativeIngredient(candidates, level) {

  if (!candidates || candidates.length === 0) {
    return null;
  }

  // STEP 1：指定レベルでの食材個数が最少の候補を抽出
  const minCount = Math.min(
    ...candidates.map(ingredient =>
      ingredient.countsByLevel[level]
    )
  );

  const minCountCandidates = candidates.filter(ingredient =>
    ingredient.countsByLevel[level] === minCount
  );

  // STEP 2：個数が同じ候補の中からエナジー最大の食材を選択
  const representative = minCountCandidates.reduce((best, current) => {

    const bestEnergy = ingredientData[best.name].energy;
    const currentEnergy = ingredientData[current.name].energy;

    return currentEnergy > bestEnergy ? current : best;

  });

  return representative;
}

// ==================================================
// ▼ Step 2-5 同順位候補数判定
// ==================================================

function getMinCountCandidates(candidates, level) {
  if (!candidates || candidates.length === 0) return [];

  // 指定レベルでの最小個数を取得
  const minCount = Math.min(
    ...candidates.map(ingredient => ingredient.countsByLevel[level])
  );

  // 最小個数の候補だけを抽出
  return candidates.filter(
    ingredient => ingredient.countsByLevel[level] === minCount
  );
}

// ==================================================
// ▼ Step 2-6 最大食材構成生成
// ==================================================

function generateMaxIngredientConfig(mon, targetIngredient) {

  // STEP 1：対象食材のデータを取得
  const targetEntry = mon.ingredients.find(
    ingredient => ingredient.name === targetIngredient
  );

  if (!targetEntry) {
    return null;
  }

  // STEP 2：対象食材の解放レベルを判定
  const unlockLevel = getIngredientUnlockLevel(targetEntry);

  // ==================================================
  // ▼ Step 2-6-1 対象食材がLv.1（AAA）
  // ==================================================

  if (unlockLevel === 1) {

    return {
      unlockLevel: 1,
      slots: [
        targetEntry,
        targetEntry,
        targetEntry
      ]
    };
  }

  // ==================================================
  // ▼ Step 2-6-2 対象食材がLv.30（ABB）
  // ==================================================

  if (unlockLevel === 30) {

    // Lv.1枠候補から代表食材を選定
    const level1Candidates = getLevel1Candidates(mon);

    const representativeA = selectRepresentativeIngredient(
      level1Candidates,
      1
    );

    if (!representativeA) {
      return null;
    }

    return {
      unlockLevel: 30,
      slots: [
        representativeA,
        targetEntry,
        targetEntry
      ]
    };
  }

  // ==================================================
  // ▼ Step 2-6-3 対象食材がLv.60（AXC）
  // ==================================================

  if (unlockLevel === 60) {

    // Lv.1枠候補から代表食材を選定
    const level1Candidates = getLevel1Candidates(mon);

    const representativeA = selectRepresentativeIngredient(
      level1Candidates,
      1
    );

    // Lv.30枠候補から代表食材を選定
    const level30Candidates = getLevel30Candidates(mon);

    const representativeX = selectRepresentativeIngredient(
      level30Candidates,
      30
    );

    if (!representativeA || !representativeX) {
      return null;
    }

    return {
      unlockLevel: 60,
      slots: [
        representativeA,
        representativeX,
        targetEntry
      ]
    };
  }

  // ==================================================
  // ▼ Step 2-6-4  想定外の解放レベル
  // ==================================================

  return null;
}

// ==================================================
// ▼ Step 2-7 同順位候補数算出
// ==================================================

function countOtherMaxConfigPatterns(mon, targetIngredient) {
  const targetEntry = mon.ingredients.find(
    ingredient => ingredient.name === targetIngredient
  );

  if (!targetEntry) return 0;

  const unlockLevel = getIngredientUnlockLevel(targetEntry);

  // A食材：AAA固定なので他パターンなし
  if (unlockLevel === 1) return 0;

  // B食材：A枠の候補数だけで決まる
  if (unlockLevel === 30) {
    const level1Candidates = getLevel1Candidates(mon);
    const minCandidatesA = getMinCountCandidates(level1Candidates, 1);

    return Math.max(0, minCandidatesA.length - 1);
  }

  // C食材：A枠とLv30枠の候補数の積で決まる
  if (unlockLevel === 60) {
    const level1Candidates = getLevel1Candidates(mon);
    const level30Candidates = getLevel30Candidates(mon);

    const minCandidatesA = getMinCountCandidates(level1Candidates, 1);
    const minCandidatesB = getMinCountCandidates(level30Candidates, 30);

    const totalPatterns = minCandidatesA.length * minCandidatesB.length;

    return Math.max(0, totalPatterns - 1);
  }

  return 0;
}
