// ==================================================
// ▼ 料理情報ポップアップの管理
// ==================================================

let activeRecipePopup = null;

// 料理ポップアップを閉じる
function closeRecipePopup() {

  if (!activeRecipePopup) return;

  activeRecipePopup.classList.remove("is-active");
  activeRecipePopup = null;

}

// 料理画像以外をクリックしたら閉じる
document.addEventListener("click", (event) => {

  if (!activeRecipePopup) return;

  if (!activeRecipePopup.contains(event.target)) {
    closeRecipePopup();
  }

});

// ==================================================
// ▼ ランキンググラフ描画
// ==================================================

function renderRankingChart(pokemonList, selectedIngredient) {

  const chartArea = document.getElementById("ranking-chart-area");

  if (!chartArea) return;

  // 表示内容をリセット
  chartArea.innerHTML = "";

  // ----------------------------------------
  // 食材情報を取得
  // ----------------------------------------

  const ingredientList = Array.isArray(ingredientData)
    ? ingredientData
    : Object.values(ingredientData);

  const ingredient = ingredientList.find(
    item => item.name === selectedIngredient
  );

  // ----------------------------------------
  // 対象ポケモンの獲得個数を取得
  // ----------------------------------------

  const rankingData = pokemonList.map((mon, index) => {

    const targetIngredient = (mon.ingredientTotals ?? []).find(
      item => item.name === selectedIngredient
    );

    const count = targetIngredient?.totalCount ?? 0;

    return {
      mon,
      count,
      roundedCount: Number(count.toFixed(1)),
      originalIndex: index
    };

  });

  rankingData.sort((a, b) => {
    return b.roundedCount - a.roundedCount
      || a.originalIndex - b.originalIndex;
  });

  // ----------------------------------------
  // 順位を計算
  // ----------------------------------------

  let currentRank = 0;
  let previousCount = null;

  rankingData.forEach((item, index) => {

    if (index === 0 || item.roundedCount !== previousCount) {
      currentRank = index + 1;
    }

    item.rank = currentRank;
    previousCount = item.roundedCount;

  });

  // ----------------------------------------
  // データがない場合
  // ----------------------------------------

  if (rankingData.length === 0) {
    chartArea.textContent = "ランキング対象のポケモンがいません。";
    return;
  }

  // ----------------------------------------
  // グラフ全体
  // ----------------------------------------

  const chart = document.createElement("div");
  chart.className = "ranking-chart";

  chart.addEventListener("click", () => {
    clearPokemonDetail();
  });

// ----------------------------------------
  // 詳細パネル表示領域
  // ----------------------------------------

  const detailArea = document.createElement("div");
  detailArea.id = "ranking-detail-area";
  detailArea.className = "ranking-detail-area";

  detailArea.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  chart.appendChild(detailArea);

  // ----------------------------------------
  // ランキング説明（折り畳み式）
  // ----------------------------------------

  const explanation = document.createElement("details");
  explanation.className = "ranking-explanation";

  // 初期状態は閉じる
  explanation.open = false;

  const explanationTitle = document.createElement("summary");
  explanationTitle.textContent = "ランキングについて";

  const explanationList = document.createElement("ul");

  const explanationItems = [
    "評価指標：1日あたりの対象食材獲得個数",
    "ランキング順：対象食材の獲得個数が多い順",
    "ポケモンレベル：Lv60固定",
    "げんき：常時81%以上",
    "睡眠条件：8.5時間一括睡眠",
    "対象ポケモン：最終進化ポケモン",
    "食材ライン：対象食材の必要個数が最大の料理を1日3食作る場合の必要個数",
  ];

  explanationItems.forEach(item => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    explanationList.appendChild(listItem);
  });

  explanation.appendChild(explanationTitle);
  explanation.appendChild(explanationList);

  chart.appendChild(explanation);

  // ----------------------------------------
  // 食材情報
  // ----------------------------------------

  const ingredientInfo = document.createElement("div");
  ingredientInfo.className = "ranking-ingredient-info";

  if (ingredient?.image) {
    const ingredientImage = document.createElement("img");
    ingredientImage.src = ingredient.image;
    ingredientImage.alt = selectedIngredient;
    ingredientInfo.appendChild(ingredientImage);
  }

  const ingredientText = document.createElement("div");
  ingredientText.className = "ranking-ingredient-text";

  const ingredientName = document.createElement("div");
  ingredientName.textContent = selectedIngredient;

  const ingredientEnergy = document.createElement("div");
  ingredientEnergy.textContent =
    `基礎エナジー：${ingredient?.energy ?? "不明"}`;

  ingredientText.appendChild(ingredientName);
  ingredientText.appendChild(ingredientEnergy);

  ingredientInfo.appendChild(ingredientText);
  chart.appendChild(ingredientInfo);

  // ----------------------------------------
  // 料理情報を取得
  // ----------------------------------------

  const recipeResult = getMaxRecipeForIngredient(selectedIngredient);

  // ----------------------------------------
  // グラフの最大値
  // ----------------------------------------

  const maxCount = Math.max(
    ...rankingData.map(item => item.count)
  );

  // 従来の最大値
  const defaultMaxValue = maxCount * 1.15;

  // 料理ラインを考慮した最大値
  const maxValue = recipeResult
    ? Math.max(
        defaultMaxValue,
        recipeResult.dailyRequiredCount + 5
      )
    : defaultMaxValue;

  // ----------------------------------------
  // グラフ本体
  // ----------------------------------------

  const chartBody = document.createElement("div");
  chartBody.className = "ranking-chart-body";

  // ----------------------------------------
  // 縦軸
  // ----------------------------------------

  const yAxis = document.createElement("div");
  yAxis.className = "ranking-y-axis";

  const chartScroll = document.createElement("div");
  chartScroll.className = "ranking-chart-scroll";

  const chartContent = document.createElement("div");
  chartContent.className = "ranking-chart-content";

  // ----------------------------------------
  // 目盛り間隔を自動決定
  // ----------------------------------------

  let tickInterval;

  if (maxValue <= 25) {
    tickInterval = 10;
  } else if (maxValue <= 100) {
    tickInterval = 25;
  } else {
    tickInterval = 50;
  }

  // ----------------------------------------
  // 目盛りの数値を作成
  // ----------------------------------------

  const tickValues = [];

  for (
    let value = 0;
    value <= maxValue;
    value += tickInterval
  ) {
    tickValues.push(value);
  }

  // 目盛り・棒グラフ専用の領域
  const plotArea = document.createElement("div");
  plotArea.className = "ranking-plot-area";

  // ----------------------------------------
  // 料理必要食材数ライン
  // ----------------------------------------

  if (recipeResult) {

    // 料理必要個数のグラフ上の位置
    const recipePosition =
      (recipeResult.dailyRequiredCount / maxValue) * 100;

    // 水平ライン
    const recipeLine = document.createElement("div");
    recipeLine.className = "ranking-recipe-line";
    recipeLine.style.bottom = `${recipePosition}%`;

    plotArea.appendChild(recipeLine);

    // 縦軸に必要個数を表示
    const recipeLabel = document.createElement("div");
    recipeLabel.className = "ranking-recipe-y-label";
    recipeLabel.textContent = recipeResult.dailyRequiredCount;
    recipeLabel.style.bottom = `${recipePosition}%`;

    yAxis.appendChild(recipeLabel);

    // 料理画像と必要個数をラインの下に表示
    renderRecipeInfo(
      plotArea,
      recipeResult,
      recipePosition,
      chartScroll
    );

  }

  tickValues.forEach(value => {

    const position = (value / maxValue) * 100;

    const label = document.createElement("div");
    label.className = "ranking-y-label";
    label.textContent = value;
    label.style.bottom = `${position}%`;

    yAxis.appendChild(label);

    const line = document.createElement("div");
    line.className = "ranking-grid-line";
    line.style.bottom = `${position}%`;

    plotArea.appendChild(line);
  });

  // ----------------------------------------
  // 棒グラフ・横軸ラベル
  // ----------------------------------------

  const barArea = document.createElement("div");
  barArea.className = "ranking-bar-area";

  const labelArea = document.createElement("div");
  labelArea.className = "ranking-label-area";

  rankingData.forEach(item => {

    const mon = item.mon;
    const count = item.count;

    // --------------------------------------
    // グラフ側：棒とデータラベル
    // --------------------------------------

    const column = document.createElement("div");
    column.className = "ranking-bar-column";

    // 棒の高さ
    const barHeight = (count / maxValue) * 100;

    // 棒
    const bar = document.createElement("div");
    bar.className = "ranking-bar";
    bar.style.height = `${barHeight}%`;

    // --------------------------------------
    // 順位ラベル
    // --------------------------------------

    const rankLabel = document.createElement("div");
    rankLabel.className = "ranking-rank-label";
    rankLabel.textContent = `Rank.${item.rank}`;

    // 1～3位は専用クラス、それ以外は通常色
    if (item.rank <= 3) {
      rankLabel.classList.add(`ranking-rank-${item.rank}`);
    } else {
      rankLabel.classList.add("ranking-rank-normal");
    }

    // 棒の左上に配置
    rankLabel.style.bottom = `calc(${barHeight}% + 20px)`;

    column.appendChild(rankLabel);

    // --------------------------------------
    // クリック時に詳細パネルを表示
    // --------------------------------------

    bar.style.cursor = "pointer";

    bar.addEventListener("click", (event) => {

      event.stopPropagation();

      // 料理ポップアップを閉じる
      closeRecipePopup();

      // ポケモン詳細を表示
      renderPokemonDetail(mon, selectedIngredient);

    });

    // データラベル
    const dataLabel = document.createElement("div");
    dataLabel.className = "ranking-data-label";
    dataLabel.textContent = count.toFixed(1);
    dataLabel.style.bottom = `calc(${barHeight}% + 5px)`;

    column.appendChild(bar);
    column.appendChild(dataLabel);

    barArea.appendChild(column);

    // --------------------------------------
    // 横軸側：ポケモン画像と名前
    // --------------------------------------

    const pokemonInfo = document.createElement("div");
    pokemonInfo.className = "ranking-pokemon-info";

    const pokemonImage = document.createElement("img");
    pokemonImage.className = "ranking-pokemon-image";
    pokemonImage.src = mon.imageCard || mon.imageDetail;
    pokemonImage.alt = mon.name;

    const pokemonName = document.createElement("div");
    pokemonName.className = "ranking-pokemon-name";
    pokemonName.textContent = mon.name;
    pokemonName.title = mon.name;

    pokemonInfo.appendChild(pokemonImage);
    pokemonInfo.appendChild(pokemonName);

    labelArea.appendChild(pokemonInfo);
  });

  // ----------------------------------------
  // グラフ領域に追加
  // ----------------------------------------

  plotArea.appendChild(barArea);

  chartContent.appendChild(plotArea);
  chartContent.appendChild(labelArea);

  chartScroll.appendChild(chartContent);

  chartBody.appendChild(yAxis);
  chartBody.appendChild(chartScroll);

  chart.appendChild(chartBody);

  chartArea.appendChild(chart);

  // ----------------------------------------
  // 脚注
  // ----------------------------------------

  const footnote = document.createElement("p");
  footnote.className = "ranking-footnote";
  footnote.textContent =
  "※各ポケモンの食材構成は、対象食材獲得個数が最大となる配列を使用しています。";

  chartArea.appendChild(footnote);
}

// ==================================================
// ▼ ランキンググラフクリア
// ==================================================

function clearRankingChart() {

  const chartArea = document.getElementById("ranking-chart-area");

  if (chartArea) {
    chartArea.innerHTML = "";
  }
}

// ==================================================
// ▼ 対象食材を使用する料理の抽出
// ==================================================

function getRecipesByIngredient(selectedIngredient) {

  return recipeData.recipes.filter(recipe => {

    return recipe.ingredients.some(
      ingredient => ingredient.name === selectedIngredient
    );

  });

}

// ==================================================
// ▼ 対象食材の必要個数が最大となる料理を取得
// ==================================================

function getMaxRecipeForIngredient(selectedIngredient) {

  // 対象食材を使用する料理を取得
  const recipes = getRecipesByIngredient(selectedIngredient);

  // 対象料理がなければ null を返す
  if (recipes.length === 0) {
    return null;
  }

  let maxRecipe = null;
  let maxIngredientCount = 0;

  recipes.forEach(recipe => {

    const ingredient = recipe.ingredients.find(
      item => item.name === selectedIngredient
    );

    // 必要個数が現在の最大値を上回る場合のみ更新
    // 同数の場合は先に登録されている料理を維持する
    if (ingredient.count > maxIngredientCount) {
      maxRecipe = recipe;
      maxIngredientCount = ingredient.count;
    }

  });

  return {
    recipe: maxRecipe,
    ingredientCount: maxIngredientCount,
    dailyRequiredCount: maxIngredientCount * 3
  };

}

  // ==================================================
  // ▼ 料理情報表示
  // ==================================================

  function renderRecipeInfo(plotArea, result, recipePosition, chartScroll) {

    const recipe = result.recipe;

    // ----------------------------------------
    // 料理情報の表示領域
    // ----------------------------------------

    const recipeInfo = document.createElement("div");
    recipeInfo.className = "ranking-recipe-info";

    // ラインの直下に配置
    recipeInfo.style.bottom =
      `calc(${recipePosition}% - 50px)`;

    // 横スクロール時も画面左端に固定
    recipeInfo.style.transform =
      `translateX(${chartScroll.scrollLeft}px)`;

    // スクロール位置に合わせて移動
    chartScroll.addEventListener("scroll", () => {
      recipeInfo.style.transform =
        `translateX(${chartScroll.scrollLeft}px)`;
    });

    // ----------------------------------------
    // 料理画像
    // ----------------------------------------

    const recipeImage = document.createElement("img");
    recipeImage.className = "ranking-recipe-image";
    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.name.ja;

    // ----------------------------------------
    // ポップアップ
    // ----------------------------------------

    const recipePopup = document.createElement("div");
    recipePopup.className = "ranking-recipe-name";

    // 料理名
    const recipeTitle = document.createElement("div");
    recipeTitle.className = "ranking-recipe-title";
    recipeTitle.textContent = recipe.name.ja;

    recipePopup.appendChild(recipeTitle);

    // ----------------------------------------
    // 必要食材一覧
    // ----------------------------------------

    const recipeIngredientList = document.createElement("div");
    recipeIngredientList.className =
      "ranking-recipe-ingredient-list";

    const ingredientList = Array.isArray(ingredientData)
      ? ingredientData
      : Object.values(ingredientData);

    recipe.ingredients.forEach(item => {

      const ingredient = ingredientList.find(
        data => data.name === item.name
      );

      const ingredientItem = document.createElement("div");
      ingredientItem.className =
        "ranking-recipe-ingredient-item";

      // 食材画像
      if (ingredient?.image) {

        const image = document.createElement("img");
        image.src = ingredient.image;
        image.alt = item.name;

        ingredientItem.appendChild(image);

      }

      // 必要個数
      const ingredientCount = document.createElement("span");
      ingredientCount.textContent = item.count;

      ingredientItem.appendChild(ingredientCount);
      recipeIngredientList.appendChild(ingredientItem);

    });

    recipePopup.appendChild(recipeIngredientList);

    // ----------------------------------------
    // 料理画像とポップアップ
    // ----------------------------------------

    const recipeImageArea = document.createElement("div");
    recipeImageArea.className = "ranking-recipe-image-area";

    recipeImageArea.appendChild(recipeImage);
    recipeImageArea.appendChild(recipePopup);

    recipeImageArea.addEventListener("click", (event) => {

      event.stopPropagation();

      // ポケモン詳細を閉じる
      clearPokemonDetail();

      // 開いている場合は閉じる
      if (activeRecipePopup === recipeImageArea) {
        closeRecipePopup();
        return;
      }

      // 別のポップアップがあれば閉じる
      closeRecipePopup();

      recipeImageArea.classList.add("is-active");
      activeRecipePopup = recipeImageArea;

    });

    // ----------------------------------------
    // 表示領域に追加
    // ----------------------------------------

    recipeInfo.appendChild(recipeImageArea);
    plotArea.appendChild(recipeInfo);

  }
