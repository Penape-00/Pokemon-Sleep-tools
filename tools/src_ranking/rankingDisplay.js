// ==================================================
// ▼ 抽出ポケモン詳細パネル表示
// ==================================================

function renderPokemonList(pokemonList, selectedIngredient, targetId = "pokemon-list") {
  const list = document.getElementById(targetId);

  if (!list) return;

  // 表示内容をリセット
  list.innerHTML = "";

  // 抽出数表示
  const heading = document.createElement("h2");
  heading.textContent = `抽出結果（${pokemonList.length}匹）`;
  list.appendChild(heading);

  // 該当ポケモンがいない場合
  if (pokemonList.length === 0) {
    const message = document.createElement("p");
    message.textContent = "対象ポケモンが見つかりませんでした。";
    list.appendChild(message);
    return;
  }

  // ingredientDataから食材情報を取得
  const ingredientList = Array.isArray(ingredientData)
    ? ingredientData
    : Object.values(ingredientData);

  function findIngredient(name) {
    return ingredientList.find(ingredient => ingredient.name === name);
  }

  // ポケモンごとに詳細パネルを生成
  pokemonList.forEach(mon => {

    const config = mon.maxIngredientConfig?.slots ?? [];

    // パネル全体
    const panel = document.createElement("div");
    panel.className = "pokemon-detail";

    // ----------------------------------------
    // 閉じるボタン
    // ----------------------------------------

    if (targetId === "ranking-detail-area") {

      const closeButton = document.createElement("button");
      closeButton.className = "pokemon-detail-close";
      closeButton.type = "button";
      closeButton.textContent = "×";
      closeButton.setAttribute("aria-label", "詳細パネルを閉じる");

      closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        clearPokemonDetail();
      });

      panel.appendChild(closeButton);
    }

    // ----------------------------------------
    // 左側：ポケモン画像・名前
    // ----------------------------------------

    const profile = document.createElement("div");
    profile.className = "pokemon-detail-profile";

    const pokemonImg = document.createElement("img");
    pokemonImg.className = "pokemon-detail-image";
    pokemonImg.src = mon.imageDetail;
    pokemonImg.alt = mon.name;

    const pokemonName = document.createElement("div");
    pokemonName.className = "pokemon-detail-name";
    pokemonName.textContent = mon.name;

    profile.appendChild(pokemonImg);
    profile.appendChild(pokemonName);

    // ----------------------------------------
    // 右側：食材構成・詳細情報
    // ----------------------------------------

    const info = document.createElement("div");
    info.className = "pokemon-detail-info";

    // 代表食材構成
    const configSection = document.createElement("div");
    configSection.className = "pokemon-detail-section";

    const configLabel = document.createElement("div");
    configLabel.className = "pokemon-detail-label";
    configLabel.textContent = "代表食材構成";

    const configContainer = document.createElement("div");
    configContainer.className = "representative-ingredients";

    config.forEach(ingredient => {
      const data = findIngredient(ingredient.name);

      const item = document.createElement("div");
      item.className = "representative-ingredient";

      if (data?.image) {
        const img = document.createElement("img");
        img.src = data.image;
        img.alt = ingredient.name;
        img.title = ingredient.name;
        item.appendChild(img);
      } else {
        item.textContent = ingredient.name;
      }

      configContainer.appendChild(item);
    });

    configSection.appendChild(configLabel);
    configSection.appendChild(configContainer);

    // その他の最大構成パターン数
    if (mon.otherMaxConfigCount > 0) {
      const otherCount = document.createElement("div");
      otherCount.className = "other-pattern-count";
      otherCount.textContent =
        `その他の最大構成：${mon.otherMaxConfigCount}パターン`;

      configSection.appendChild(otherCount);
    }

    info.appendChild(configSection);

    // ----------------------------------------
    // 食材ごとの個数
    // ----------------------------------------

    const countSection = document.createElement("div");
    countSection.className = "pokemon-detail-section";

    const countLabel = document.createElement("div");
    countLabel.className = "pokemon-detail-label";
    countLabel.textContent = "食材個数";

    const countContainer = document.createElement("div");
    countContainer.className = "ingredient-counts";

    // 計算エンジンで集計した食材個数を取得
    const ingredientTotals = mon.ingredientTotals ?? [];

    ingredientTotals.forEach(ingredient => {
      const name = ingredient.name;
      const data = findIngredient(name);

      const item = document.createElement("div");
      item.className = "ingredient-count-item";

      // 対象食材を強調
      if (name === selectedIngredient) {
        item.classList.add("target-ingredient");
      }

      if (data?.image) {
        const img = document.createElement("img");
        img.src = data.image;
        img.alt = name;
        item.appendChild(img);
      }

      // 食材名
      const nameText = document.createElement("span");
      nameText.className = "ingredient-name";
      nameText.textContent = name;
      item.appendChild(nameText);

      // 食材個数
      const countText = document.createElement("span");
      countText.className = "ingredient-count";
      countText.textContent = `×${ingredient.totalCount.toFixed(1)}個`;
      item.appendChild(countText);

      countContainer.appendChild(item);
    });

    countSection.appendChild(countLabel);
    countSection.appendChild(countContainer);

    info.appendChild(countSection);

    // ----------------------------------------
    // 詳細評価
    // ----------------------------------------

    const stats = document.createElement("div");
    stats.className = "pokemon-detail-stats";

    // 補正後の食材確率
    const ingredientRate = document.createElement("div");
    ingredientRate.className = "pokemon-detail-stat";

    ingredientRate.textContent =
      `食材確率：${
        Number.isFinite(mon.ingredientRate)
          ? (mon.ingredientRate * 100).toFixed(1) + "%"
          : "計算不可"
      }`;

    // 食材おてつだい回数
    const ingredientHelp = document.createElement("div");
    ingredientHelp.className = "pokemon-detail-stat";

    ingredientHelp.textContent =
      `食材おてつだい回数：${
        Number.isFinite(mon.ingredientHelpCount)
          ? mon.ingredientHelpCount.toFixed(1) + "回"
          : "計算不可"
      }`;

    stats.appendChild(ingredientRate);
    stats.appendChild(ingredientHelp);

    info.appendChild(stats);

    // ----------------------------------------
    // パネルに追加
    // ----------------------------------------

    panel.appendChild(profile);
    panel.appendChild(info);

    list.appendChild(panel);
  });
}

// ==================================================
// ▼ 選択ポケモンの詳細パネル表示
// ==================================================

function renderPokemonDetail(mon, selectedIngredient) {

  const detailArea = document.getElementById(
    "ranking-detail-area"
  );

  if (!detailArea) return;

  // 詳細表示をリセット
  detailArea.innerHTML = "";

  // ポケモンが指定されていない場合
  if (!mon) return;

  // 既存の詳細パネル生成処理を1匹分だけ利用
  renderPokemonList(
    [mon],
    selectedIngredient,
    "ranking-detail-area"
  );

  // 抽出結果の見出しは詳細パネルでは不要なので削除
  const heading = detailArea.querySelector("h2");

  if (heading) {
    heading.remove();
  }
}

// ==================================================
// ▼ 詳細パネルクリア
// ==================================================

function clearPokemonDetail() {

  const detailArea = document.getElementById(
    "ranking-detail-area"
  );

  if (detailArea) {
    detailArea.innerHTML = "";
  }
}
