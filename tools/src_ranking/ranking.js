// ==================================================
// ▼ 現在選択中の食材
// ==================================================

let currentSelectedIngredient = null;

// ==================================================
// ▼ メニュー開閉
// ==================================================

document.addEventListener("DOMContentLoaded", () => {
  setupMenuToggle();
  setupIngredientDropdown();
  setupSectionToggle();
  setupRankingConditions();
});

function setupMenuToggle() {
  const menuBtn = document.getElementById("menu-button");
  const sideMenu = document.getElementById("side-menu");
  const overlay = document.getElementById("overlay");
  if (!menuBtn || !sideMenu || !overlay) return;
  
  menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("open");
    overlay.classList.add("show");
  });

  overlay.addEventListener("click", () => {
    sideMenu.classList.remove("open");
    overlay.classList.remove("show");
  });
}

// ==================================================
// ▼ セクション開閉
// ==================================================

function setupSectionToggle() {
  const sectionTitles = document.querySelectorAll(
    ".section-setting > .section-title[data-target]"
  );

  sectionTitles.forEach(title => {
    const section = title.closest(".section-setting");
    const targetSelector = title.dataset.target;
    const target = document.querySelector(targetSelector);

    if (!target) return;

    const toggleIcon = title.querySelector(".toggle-icon");

    // 初期状態は閉じる
    target.style.display = "block";
    target.style.height = "0px";
    target.style.paddingTop = "0px";
    target.style.paddingBottom = "0px";
    target.style.overflow = "hidden";
    target.style.transition = "height 0.3s ease";

    section.classList.remove("open");
    title.classList.remove("open");
    title.setAttribute("aria-expanded", "false");

    if (toggleIcon) {
      toggleIcon.textContent = "+";
    }

    // 開閉アニメーション終了時
    target.addEventListener("transitionend", event => {
      if (event.propertyName !== "height") return;

      // 開いている場合は高さを自動調整
      if (title.classList.contains("open")) {
        target.style.height = "auto";
      }
    });

    // 見出しクリック時
    title.addEventListener("click", () => {
      const isClosed = !title.classList.contains("open");

      if (isClosed) {
        // ------------------------------
        // 開く
        // ------------------------------

        section.classList.add("open");
        title.classList.add("open");
        title.setAttribute("aria-expanded", "true");

        if (toggleIcon) {
          toggleIcon.textContent = "−";
        }

        // CSSで設定したpaddingを戻す
        target.style.paddingTop = "";
        target.style.paddingBottom = "";

        // 高さを0から内容の高さへ変更
        target.style.height = target.scrollHeight + "px";

      } else {
        // ------------------------------
        // 閉じる
        // ------------------------------

        // 現在の高さを取得
        target.style.height = target.scrollHeight + "px";

        // 高さを確定させる
        void target.offsetHeight;

        section.classList.remove("open");
        title.classList.remove("open");
        title.setAttribute("aria-expanded", "false");

        if (toggleIcon) {
          toggleIcon.textContent = "+";
        }

        // paddingもなくして余白を解消
        target.style.paddingTop = "0px";
        target.style.paddingBottom = "0px";

        // 高さを0にする
        target.style.height = "0px";
      }
    });
  });
}

// ==================================================
// ▼ 食材ドロップダウン生成
// ==================================================

// ==================================================
// ▼ 食材ドロップダウン生成
// ==================================================

function setupIngredientDropdown() {

  const select = document.getElementById("ingredient-select");
  const dropdown = document.getElementById("ingredient-dropdown");
  const list = document.getElementById("ingredient-dropdown-list");
  const selectedText = select?.querySelector(".custom-dropdown-selected");

  if (!select || !dropdown || !list || !selectedText) return;

  // ---------------------------------------------
  // STEP 1：食材一覧を取得して五十音順に並べ替え
  // ---------------------------------------------

  const ingredients = Object.keys(ingredientData)
    .sort((a, b) => {
      return ingredientData[a].name.localeCompare(
        ingredientData[b].name,
        "ja"
      );
    });

  // ---------------------------------------------
  // STEP 2：ドロップダウンの開閉
  // ---------------------------------------------

  function openDropdown() {
    list.hidden = false;
    select.setAttribute("aria-expanded", "true");
    dropdown.classList.add("is-open");
  }

  function closeDropdown() {
    list.hidden = true;
    select.setAttribute("aria-expanded", "false");
    dropdown.classList.remove("is-open");
  }

  select.addEventListener("click", () => {

    if (list.hidden) {
      openDropdown();
    } else {
      closeDropdown();
    }

  });

  // ---------------------------------------------
  // STEP 3：食材選択時の処理
  // ---------------------------------------------

  function selectIngredient(ingredientKey) {

    const ingredient = ingredientData[ingredientKey];

    if (!ingredient) return;

    // 選択中の食材名を更新
    selectedText.textContent = ingredient.name;

    // 選択状態を更新
    list.querySelectorAll(".custom-dropdown-option").forEach(option => {
      const isSelected = option.dataset.value === ingredientKey;

      option.setAttribute("aria-selected", String(isSelected));
      option.classList.toggle("is-selected", isSelected);
    });

    closeDropdown();

    // 既存のランキング抽出処理
    currentSelectedIngredient = ingredientKey;
    pickupPokemon(ingredientKey);
  }

  // ---------------------------------------------
  // STEP 4：未選択状態に戻す選択肢
  // ---------------------------------------------

  const placeholder = document.createElement("div");
  placeholder.className = "custom-dropdown-option";
  placeholder.setAttribute("role", "option");
  placeholder.setAttribute("aria-selected", "false");
  placeholder.setAttribute("tabindex", "0");
  placeholder.textContent = "食材を選択してください";

  placeholder.addEventListener("click", () => {

    currentSelectedIngredient = null;

    selectedText.textContent = "食材を選択してください";

    list.querySelectorAll(".custom-dropdown-option").forEach(option => {
      option.setAttribute("aria-selected", "false");
      option.classList.remove("is-selected");
    });

    closeDropdown();
    clearRankingChart();

  });

  list.appendChild(placeholder);

  // ---------------------------------------------
  // STEP 5：選択肢の生成
  // ---------------------------------------------

  ingredients.forEach(ingredientKey => {

    const ingredient = ingredientData[ingredientKey];

    const option = document.createElement("div");
    option.className = "custom-dropdown-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.setAttribute("tabindex", "0");
    option.dataset.value = ingredientKey;

    // 食材画像
    if (ingredient.image) {
      const img = document.createElement("img");
      img.src = ingredient.image;
      img.alt = "";
      img.className = "custom-dropdown-option-image";
      option.appendChild(img);
    }

    // 食材名
    const name = document.createElement("span");
    name.textContent = ingredient.name;
    option.appendChild(name);

    // クリックで選択
    option.addEventListener("click", () => {
      selectIngredient(ingredientKey);
    });

    // Enter / Spaceキーでも選択可能
    option.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectIngredient(ingredientKey);
      }

    });

    list.appendChild(option);

  });

  // ---------------------------------------------
  // STEP 6：リスト外クリックで閉じる
  // ---------------------------------------------

  document.addEventListener("click", event => {

    if (!dropdown.contains(event.target)) {
      closeDropdown();
    }

  });

  // ---------------------------------------------
  // STEP 7：Escapeキーで閉じる
  // ---------------------------------------------

  dropdown.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeDropdown();
      select.focus();
    }

  });

}

// ==================================================
// ▼ Step 2-1 対象ポケモン抽出
// ==================================================

function pickupPokemon(selectedIngredient) {

  currentSelectedIngredient = selectedIngredient;

  // =============================================
  // STEP 1：ランキング対象ポケモンの抽出
  // =============================================

  const candidates = pokedexData_All.filter(mon => {

    // 最終進化系のみ抽出
    if (mon.evolutionStage !== 0) return false;

    // 対象食材を持つポケモンのみ抽出
    const hasIngredient = mon.ingredients?.some(
      ing => ing.name === selectedIngredient
    );

    return hasIngredient;
  });

  // =============================================
  // STEP 2：適用済み条件の取得
  // =============================================

  const conditions = getAppliedRankingConditions();

  // =============================================
  // STEP 3：各ポケモンの計算
  // =============================================

  const candidatesWithConfig = candidates.map(mon => {

    // -----------------------------------------
    // 3-1：最大食材構成
    // -----------------------------------------

    const maxIngredientConfig =
      generateMaxIngredientConfig(mon, selectedIngredient);

    const otherMaxConfigCount =
      countOtherMaxConfigPatterns(mon, selectedIngredient);


    // 最大食材構成を生成できない場合
    if (!maxIngredientConfig) {
      return {
        ...mon,
        maxIngredientConfig,
        otherMaxConfigCount,
        calculationError: "食材構成を生成できません"
      };
    }

    // -----------------------------------------
    // 3-2：標準おてつだい時間
    // -----------------------------------------

    const standardHelpTime =
      calcRankingStandardHelpTime(
        mon.baseHelpTime,
        conditions
      );

    // -----------------------------------------
    // 3-3：実おてつだい時間
    // -----------------------------------------

    const actualHelpTime =
      calcRankingActualHelpTime(
        standardHelpTime,
        conditions
      );

    // -----------------------------------------
    // 3-4：食材確率
    // -----------------------------------------

    const ingredientRate =
      calcRankingIngredientRate(
        mon.ingRate,
        conditions
      );

    // -----------------------------------------
    // 3-5：最大所持数
    // -----------------------------------------

    const maxHold =
      calcRankingMaxHold(
        mon.maxHold,
        conditions
      );

    // -----------------------------------------
    // 3-6：1回のおてつだい期待獲得個数
    // -----------------------------------------

    const helpGain =
      calcRankingHelpGainExpected(
        {
          ...mon,
          maxIngredientConfig
        },
        ingredientRate
      );

    // -----------------------------------------
    // 3-7：最大所持数到達回数
    // -----------------------------------------

    const reachMaxHoldCount =
      calcRankingReachMaxHoldCount(
        maxHold,
        helpGain.expectedGain
      );

    // -----------------------------------------
    // 3-8：1日の有効・無効おてつだい回数
    // -----------------------------------------

    const helpCounts =
      calcRankingHelpCounts(
        actualHelpTime,
        reachMaxHoldCount
      );

    // -----------------------------------------
    // 3-9：1日の食材おてつだい回数
    // -----------------------------------------

    const ingredientHelpCount =
      helpCounts.effectiveCount * ingredientRate;

    // -----------------------------------------
    // 3-10：各食材の期待個数・エナジー
    // -----------------------------------------

    const ingredientTotals =
      calcRankingIngredientTotals(
        {
          ...mon,
          maxIngredientConfig
        },
        ingredientHelpCount,
        ingredientData
      );

    // -----------------------------------------
    // 3-11：計算結果をまとめる
    // -----------------------------------------

    return {
      ...mon,

      maxIngredientConfig,
      otherMaxConfigCount,

      standardHelpTime,
      actualHelpTime,

      ingredientRate,
      maxHold,

      helpGainExpected: helpGain.expectedGain,
      berryCount: helpGain.berryCount,
      ingredientExpected: helpGain.ingredientExpected,

      reachMaxHoldCount,
      ...helpCounts,

      ingredientHelpCount,
      ingredientTotals
    };

  });

  // =============================================
  // STEP 4：画面表示
  // =============================================

  renderRankingChart(candidatesWithConfig, selectedIngredient);
}
