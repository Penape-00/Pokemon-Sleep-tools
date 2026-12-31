// recipeData.js
// ① 料理情報 / ② レシピレベルボーナス / ③ 表示エナジー計算
// 通常の <script src=".../recipeData.js"></script> で読み込む想定

// 画像の基準位置は、このJSファイルが置かれたフォルダー。
// ※通常のscriptタグから読み込む場合に使用できます。
const recipeImageBaseUrl = new URL("./img/recipe/", document.currentScript.src);

function getRecipeImagePath(englishName) {
  return new URL(`${encodeURIComponent(englishName)}.png`, recipeImageBaseUrl).href;
}

const recipeData = {
  recipes: [
    {
      id: "C-001",
      name: {
        ja: "とくせんリンゴカレー",
        en: "Fancy Apple Curry",
      },
      category: "curry",
      ingredients: [
        { name: "とくせんリンゴ", count: 7 },
      ],
      baseEnergy: 748,
      image: getRecipeImagePath("Fancy Apple Curry"),
    },

    {
      id: "C-002",
      name: {
        ja: "あぶりテールカレー",
        en: "Grilled Tail Curry",
      },
      category: "curry",
      ingredients: [
        { name: "おいしいシッポ", count: 8 },
        { name: "げきからハーブ", count: 25 },
      ],
      baseEnergy: 7483,
      image: getRecipeImagePath("Grilled Tail Curry"),
    },

    {
      id: "C-003",
      name: {
        ja: "サンパワートマトカレー",
        en: "Solar Power Tomato Curry",
      },
      category: "curry",
      ingredients: [
        { name: "あんみんトマト", count: 10 },
        { name: "げきからハーブ", count: 5 },
      ],
      baseEnergy: 2078,
      image: getRecipeImagePath("Solar Power Tomato Curry"),
    },

    {
      id: "C-004",
      name: {
        ja: "ぜったいねむりバターカレー",
        en: "Dream Eater Butter Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ほっこりポテト", count: 18 },
        { name: "あんみんトマト", count: 15 },
        { name: "リラックスカカオ", count: 12 },
        { name: "モーモーミルク", count: 10 },
      ],
      baseEnergy: 9010,
      image: getRecipeImagePath("Dream Eater Butter Curry"),
    },

    {
      id: "C-005",
      name: {
        ja: "からくちネギもりカレー",
        en: "Spicy Leek Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ふといながねぎ", count: 14 },
        { name: "あったかジンジャー", count: 10 },
        { name: "げきからハーブ", count: 8 },
      ],
      baseEnergy: 5900,
      image: getRecipeImagePath("Spicy Leek Curry"),
    },

    {
      id: "C-006",
      name: {
        ja: "キノコのほうしカレー",
        en: "Spore Mushroom Curry",
      },
      category: "curry",
      ingredients: [
        { name: "あじわいキノコ", count: 14 },
        { name: "ほっこりポテト", count: 9 },
      ],
      baseEnergy: 4162,
      image: getRecipeImagePath("Spore Mushroom Curry"),
    },

    {
      id: "C-007",
      name: {
        ja: "おやこあいカレー",
        en: "Egg Bomb Curry",
      },
      category: "curry",
      ingredients: [
        { name: "あまいミツ", count: 12 },
        { name: "とくせんリンゴ", count: 11 },
        { name: "とくせんエッグ", count: 8 },
        { name: "ほっこりポテト", count: 4 },
      ],
      baseEnergy: 4523,
      image: getRecipeImagePath("Egg Bomb Curry"),
    },

    {
      id: "C-008",
      name: {
        ja: "満腹チーズバーグカレー",
        en: "Hearty Cheeseburger Curry",
      },
      category: "curry",
      ingredients: [
        { name: "モーモーミルク", count: 8 },
        { name: "マメミート", count: 8 },
      ],
      baseEnergy: 1910,
      image: getRecipeImagePath("Hearty Cheeseburger Curry"),
    },

    {
      id: "C-009",
      name: {
        ja: "ほっこりホワイトシチュー",
        en: "Soft Potato Chowder",
      },
      category: "curry",
      ingredients: [
        { name: "モーモーミルク", count: 10 },
        { name: "ほっこりポテト", count: 8 },
        { name: "あじわいキノコ", count: 4 },
      ],
      baseEnergy: 3181,
      image: getRecipeImagePath("Soft Potato Chowder"),
    },

    {
      id: "C-010",
      name: {
        ja: "たんじゅんホワイトシチュー",
        en: "Simple Chowder",
      },
      category: "curry",
      ingredients: [
          { name: "モーモーミルク", count: 7 },
      ],
      baseEnergy: 814,
      image: getRecipeImagePath("Simple Chowder"),
    },

    {
      id: "C-011",
      name: {
        ja: "マメバーグカレー",
        en: "Beanburger Curry",
      },
      category: "curry",
      ingredients: [
        { name: "マメミート", count: 7 },
      ],
      baseEnergy: 856,
      image: getRecipeImagePath("Beanburger Curry"),
    },

    {
      id: "C-012",
      name: {
        ja: "ベイビィハニーカレー",
        en: "Mild Honey Curry",
      },
      category: "curry",
      ingredients: [
        { name: "あまいミツ", count: 7 },
      ],
      baseEnergy: 839,
      image: getRecipeImagePath("Mild Honey Curry"),
    },

    {
      id: "C-013",
      name: {
        ja: "ニンジャカレー",
        en: "Ninja Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ワカクサ大豆", count: 24 },
        { name: "マメミート", count: 9 },
        { name: "ふといながねぎ", count: 12 },
        { name: "あじわいキノコ", count: 5 },
      ],
      baseEnergy: 9445,
      image: getRecipeImagePath("Ninja Curry"),
    },

    {
      id: "C-014",
      name: {
        ja: "ひでりカツレツカレー",
        en: "Drought Katsu Curry",
      },
      category: "curry",
      ingredients: [
        { name: "マメミート", count: 10 },
        { name: "ピュアなオイル", count: 5 },
      ],
      baseEnergy: 1942,
      image: getRecipeImagePath("Drought Katsu Curry"),
    },

    {
      id: "C-015",
      name: {
        ja: "とけるオムカレー",
        en: "Melty Omelette Curry",
      },
      category: "curry",
      ingredients: [
        { name: "とくせんエッグ", count: 10 },
        { name: "あんみんトマト", count: 6 },
      ],
      baseEnergy: 2150,
      image: getRecipeImagePath("Melty Omelette Curry"),
    },

    {
      id: "C-016",
      name: {
        ja: "ビルドアップマメカレー",
        en: "Bulk Up Bean Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ワカクサ大豆", count: 12 },
        { name: "マメミート", count: 6 },
        { name: "げきからハーブ", count: 4 },
        { name: "とくせんエッグ", count: 4 },
      ],
      baseEnergy: 3372,
      image: getRecipeImagePath("Bulk Up Bean Curry"),
    },

    {
      id: "C-017",
      name: {
        ja: "じゅうなんコーンシチュー",
        en: "Limber Corn Stew",
      },
      category: "curry",
      ingredients: [
        { name: "ワカクサコーン", count: 14 },
        { name: "モーモーミルク", count: 8 },
        { name: "ほっこりポテト", count: 8 },
      ],
      baseEnergy: 4670,
      image: getRecipeImagePath("Limber Corn Stew"),
    },

    {
      id: "C-018",
      name: {
        ja: "れんごくコーンキーマカレー",
        en: "Inferno Corn Keema Curry",
      },
      category: "curry",
      ingredients: [
        { name: "げきからハーブ", count: 27 },
        { name: "マメミート", count: 24 },
        { name: "ワカクサコーン", count: 14 },
        { name: "あったかジンジャー", count: 12 },
      ],
      baseEnergy: 13690,
      image: getRecipeImagePath("Inferno Corn Keema Curry"),
    },

    {
      id: "C-019",
      name: {
        ja: "ピヨピヨパンチ辛口カレー",
        en: "Dizzy Punch Spicy Curry",
      },
      category: "curry",
      ingredients: [
        { name: "めざましコーヒー", count: 11 },
        { name: "げきからハーブ", count: 11 },
        { name: "あまいミツ", count: 11 },
      ],
      baseEnergy: 5702,
      image: getRecipeImagePath("Dizzy Punch Spicy Curry"),
    },

    {
      id: "C-020",
      name: {
        ja: "めざめるパワーシチュー",
        en: "Hidden Power Perk-Up Stew",
      },
      category: "curry",
      ingredients: [
        { name: "ワカクサ大豆", count: 28 },
        { name: "あんみんトマト", count: 25 },
        { name: "あじわいキノコ", count: 23 },
        { name: "めざましコーヒー", count: 16 },
      ],
      baseEnergy: 19061,
      image: getRecipeImagePath("Hidden Power Perk-Up Stew"),
    },

    {
      id: "C-021",
      name: {
        ja: "いあいぎりすき焼きカレー",
        en: "Cut Sukiyaki Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ふといながねぎ", count: 27 },
        { name: "マメミート", count: 26 },
        { name: "あまいミツ", count: 26 },
        { name: "とくせんエッグ", count: 22 },
      ],
      baseEnergy: 20655,
      image: getRecipeImagePath("Cut Sukiyaki Curry"),
    },

    {
      id: "C-022",
      name: {
        ja: "なりきりバケッチャシチュー",
        en: "Role Play Pumpkaboo Stew",
      },
      category: "curry",
      ingredients: [
        { name: "ずっしりカボチャ", count: 10 },
        { name: "マメミート", count: 16 },
        { name: "ほっこりポテト", count: 18 },
        { name: "あじわいキノコ", count: 25 },
      ],
      baseEnergy: 15621,
      image: getRecipeImagePath("Role Play Pumpkaboo Stew"),
    },

    {
      id: "C-023",
      name: {
        ja: "しんりょくアボカドグラタン",
        en: "Overgrow Avocado Gratin",
      },
      category: "curry",
      ingredients: [
        { name: "つやつやアボカド", count: 22 },
        { name: "ほっこりポテト", count: 20 },
        { name: "モーモーミルク", count: 41 },
        { name: "ピュアなオイル", count: 32 },
      ],
      baseEnergy: 24802,
      image: getRecipeImagePath("Overgrow Avocado Gratin"),
    },

    {
      id: "C-024",
      name: {
        ja: "ワカクサカレーパン",
        en: "Greengrass Curry Bun",
      },
      category: "curry",
      ingredients: [
        { name: "あったかジンジャー", count: 20 },
        { name: "げきからハーブ", count: 20 },
        { name: "ワカクサ大豆", count: 8 },
        { name: "ピュアなオイル", count: 15 },
      ],
      baseEnergy: 10945,
      image: getRecipeImagePath("Greengrass Curry Bun"),
    },

    {
      id: "C-025",
      name: {
        ja: "とびはねるカレーうどん",
        en: "Bounce Curry Udon",
      },
      category: "curry",
      ingredients: [
        { name: "あったかジンジャー", count: 39 },
        { name: "あじわいキノコ", count: 31 },
        { name: "げきからハーブ", count: 22 },
        { name: "マメミート", count: 20 },
      ],
      baseEnergy: 25539,
      image: getRecipeImagePath("Bounce Curry Udon"),
    },

    {
      id: "C-026",
      name: {
        ja: "タネばくだんナンカレー",
        en: "Seed Bomb Naan and Curry",
      },
      category: "curry",
      ingredients: [
        { name: "ひとくちナッツ", count: 15 },
        { name: "ずっしりカボチャ", count: 12 },
        { name: "ワカクサコーン", count: 12 },
      ],
      baseEnergy: 7950,
      image: getRecipeImagePath("Seed Bomb Naan and Curry"),
    },

    {
      id: "S-001",
      name: {
        ja: "ヤドンテールのペッパーサラダ",
        en: "Slowpoke Tail Pepper Salad",
      },
      category: "salad",
      ingredients: [
        { name: "おいしいシッポ", count: 10 },
        { name: "げきからハーブ", count: 10 },
        { name: "ピュアなオイル", count: 15 },
      ],
      baseEnergy: 8169,
      image: getRecipeImagePath("Slowpoke Tail Pepper Salad"),
    },

    {
      id: "S-002",
      name: {
        ja: "キノコのほうしサラダ",
        en: "Spore Mushroom Salad",
      },
      category: "salad",
      ingredients: [
        { name: "あじわいキノコ", count: 17 },
        { name: "あんみんトマト", count: 8 },
        { name: "ピュアなオイル", count: 8 },
      ],
      baseEnergy: 5859,
      image: getRecipeImagePath("Spore Mushroom Salad"),
    },

    {
      id: "S-003",
      name: {
        ja: "ゆきかきシーザーサラダ",
        en: "Snow Cloak Caesar Salad",
      },
      category: "salad",
      ingredients: [
        { name: "モーモーミルク", count: 10 },
        { name: "マメミート", count: 6 },
      ],
      baseEnergy: 1898,
      image: getRecipeImagePath("Snow Cloak Caesar Salad"),
    },

    {
      id: "S-004",
      name: {
        ja: "くいしんぼうポテトサラダ",
        en: "Gluttony Potato Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ほっこりポテト", count: 14 },
        { name: "とくせんエッグ", count: 9 },
        { name: "マメミート", count: 7 },
        { name: "とくせんリンゴ", count: 6 },
      ],
      baseEnergy: 5040,
      image: getRecipeImagePath("Gluttony Potato Salad"),
    },

    {
      id: "S-005",
      name: {
        ja: "うるおいとうふサラダ",
        en: "Water Veil Tofu Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ワカクサ大豆", count: 15 },
        { name: "あんみんトマト", count: 9 },
      ],
      baseEnergy: 3113,
      image: getRecipeImagePath("Water Veil Tofu Salad"),
    },

    {
      id: "S-006",
      name: {
        ja: "ばかぢからワイルドサラダ",
        en: "Superpower Extreme Salad",
      },
      category: "salad",
      ingredients: [
        { name: "マメミート", count: 9 },
        { name: "あったかジンジャー", count: 6 },
        { name: "とくせんエッグ", count: 5 },
        { name: "ほっこりポテト", count: 3 },
      ],
      baseEnergy: 3046,
      image: getRecipeImagePath("Superpower Extreme Salad"),
    },

    {
      id: "S-007",
      name: {
        ja: "マメハムサラダ",
        en: "Bean Ham Salad",
      },
      category: "salad",
      ingredients: [
        { name: "マメミート", count: 8 },
      ],
      baseEnergy: 978,
      image: getRecipeImagePath("Bean Ham Salad"),
    },

    {
      id: "S-008",
      name: {
        ja: "あんみんトマトサラダ",
        en: "Snoozy Tomato Salad",
      },
      category: "salad",
      ingredients: [
        { name: "あんみんトマト", count: 8 },
      ],
      baseEnergy: 1045,
      image: getRecipeImagePath("Snoozy Tomato Salad"),
    },

    {
      id: "S-009",
      name: {
        ja: "モーモーカプレーゼ",
        en: "Moomoo Caprese Salad",
      },
      category: "salad",
      ingredients: [
        { name: "モーモーミルク", count: 12 },
        { name: "あんみんトマト", count: 6 },
        { name: "ピュアなオイル", count: 5 },
      ],
      baseEnergy: 2942,
      image: getRecipeImagePath("Moomoo Caprese Salad"),
    },

    {
      id: "S-010",
      name: {
        ja: "ムラっけチョコミートサラダ",
        en: "Contrary Chocolate Meat Salad",
      },
      category: "salad",
      ingredients: [
        { name: "リラックスカカオ", count: 14 },
        { name: "マメミート", count: 9 },
      ],
      baseEnergy: 3665,
      image: getRecipeImagePath("Contrary Chocolate Meat Salad"),
    },

    {
      id: "S-011",
      name: {
        ja: "オーバーヒートサラダ",
        en: "Overheat Ginger Salad",
      },
      category: "salad",
      ingredients: [
        { name: "げきからハーブ", count: 17 },
        { name: "あったかジンジャー", count: 10 },
        { name: "あんみんトマト", count: 8 },
      ],
      baseEnergy: 5225,
      image: getRecipeImagePath("Overheat Ginger Salad"),
    },

    {
      id: "S-012",
      name: {
        ja: "とくせんリンゴサラダ",
        en: "Fancy Apple Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんリンゴ", count: 8 },
      ],
      baseEnergy: 855,
      image: getRecipeImagePath("Fancy Apple Salad"),
    },

    {
      id: "S-013",
      name: {
        ja: "めんえきねぎサラダ",
        en: "Immunity Leek Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ふといながねぎ", count: 10 },
        { name: "あったかジンジャー", count: 5 },
      ],
      baseEnergy: 2845,
      image: getRecipeImagePath("Immunity Leek Salad"),
    },

    {
      id: "S-014",
      name: {
        ja: "メロメロりんごのチーズサラダ",
        en: "Dazzling Apple Cheese Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんリンゴ", count: 15 },
        { name: "モーモーミルク", count: 5 },
        { name: "ピュアなオイル", count: 3 },
      ],
      baseEnergy: 2655,
      image: getRecipeImagePath("Dazzling Apple Cheese Salad"),
    },

    {
      id: "S-015",
      name: {
        ja: "ニンジャサラダ",
        en: "Ninja Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ふといながねぎ", count: 15 },
        { name: "ワカクサ大豆", count: 19 },
        { name: "あじわいキノコ", count: 12 },
        { name: "あったかジンジャー", count: 11 },
      ],
      baseEnergy: 11659,
      image: getRecipeImagePath("Ninja Salad"),
    },

    {
      id: "S-016",
      name: {
        ja: "ねっぷうとうふサラダ",
        en: "Heat Wave Tofu Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ワカクサ大豆", count: 10 },
        { name: "げきからハーブ", count: 6 },
      ],
      baseEnergy: 2114,
      image: getRecipeImagePath("Heat Wave Tofu Salad"),
    },

    {
      id: "S-017",
      name: {
        ja: "ワカクササラダ",
        en: "Greengrass Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ピュアなオイル", count: 22 },
        { name: "ワカクサコーン", count: 17 },
        { name: "あんみんトマト", count: 14 },
        { name: "ほっこりポテト", count: 9 },
      ],
      baseEnergy: 11393,
      image: getRecipeImagePath("Greengrass Salad"),
    },

    {
      id: "S-018",
      name: {
        ja: "めいそうスイートサラダ",
        en: "Calm Mind Fruit Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんリンゴ", count: 21 },
        { name: "あまいミツ", count: 16 },
        { name: "ワカクサコーン", count: 12 },
      ],
      baseEnergy: 7675,
      image: getRecipeImagePath("Calm Mind Fruit Salad"),
    },

    {
      id: "S-019",
      name: {
        ja: "みだれづきコーンサラダ",
        en: "Fury Attack Corn Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ワカクサコーン", count: 9 },
        { name: "ピュアなオイル", count: 8 },
      ],
      baseEnergy: 2785,
      image: getRecipeImagePath("Fury Attack Corn Salad"),
    },

    {
      id: "S-020",
      name: {
        ja: "クロスチョップドサラダ",
        en: "Cross Chop Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんエッグ", count: 20 },
        { name: "マメミート", count: 15 },
        { name: "ワカクサコーン", count: 11 },
        { name: "あんみんトマト", count: 10 },
      ],
      baseEnergy: 8755,
      image: getRecipeImagePath("Cross Chop Salad"),
    },

    {
      id: "S-021",
      name: {
        ja: "まけんきコーヒーサラダ",
        en: "Defiant Coffee-Dressed Salad",
      },
      category: "salad",
      ingredients: [
        { name: "めざましコーヒー", count: 28 },
        { name: "マメミート", count: 28 },
        { name: "ピュアなオイル", count: 22 },
        { name: "ほっこりポテト", count: 22 },
      ],
      baseEnergy: 20218,
      image: getRecipeImagePath("Defiant Coffee-Dressed Salad"),
    },

    {
      id: "S-022",
      name: {
        ja: "はなふぶきミモザサラダ",
        en: "Petal Blizzard Layered Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんエッグ", count: 25 },
        { name: "ピュアなオイル", count: 17 },
        { name: "ほっこりポテト", count: 15 },
        { name: "マメミート", count: 12 },
      ],
      baseEnergy: 11811,
      image: getRecipeImagePath("Petal Blizzard Layered Salad"),
    },

    {
      id: "S-023",
      name: {
        ja: "りんごさんヨーグルトサラダ",
        en: "Apple Acid Yogurt-Dressed Salad",
      },
      category: "salad",
      ingredients: [
        { name: "とくせんエッグ", count: 35 },
        { name: "とくせんリンゴ", count: 28 },
        { name: "あんみんトマト", count: 23 },
        { name: "モーモーミルク", count: 18 },
      ],
      baseEnergy: 19293,
      image: getRecipeImagePath("Apple Acid Yogurt-Dressed Salad"),
    },

    {
      id: "S-024",
      name: {
        ja: "くだけるアボカドサラダ",
        en: "Luscious Avocado Salad",
      },
      category: "salad",
      ingredients: [
        { name: "つやつやアボカド", count: 14 },
        { name: "ワカクサ大豆", count: 18 },
        { name: "ピュアなオイル", count: 10 },
      ],
      baseEnergy: 7125,
      image: getRecipeImagePath("Luscious Avocado Salad"),
    },

    {
      id: "S-025",
      name: {
        ja: "じならしワカモレチップス",
        en: "Bulldoze Guacamole and Chips",
      },
      category: "salad",
      ingredients: [
        { name: "つやつやアボカド", count: 28 },
        { name: "ワカクサコーン", count: 25 },
        { name: "げきからハーブ", count: 30 },
        { name: "ワカクサ大豆", count: 22 },
      ],
      baseEnergy: 25162,
      image: getRecipeImagePath("Bulldoze Guacamole and Chips"),
    },

    {
      id: "S-026",
      name: {
        ja: "ごろごろねっとうサラダ",
        en: "Scald Chunky Salad",
      },
      category: "salad",
      ingredients: [
        { name: "ずっしりカボチャ", count: 20 },
        { name: "ほっこりポテト", count: 30 },
        { name: "ワカクサコーン", count: 18 },
        { name: "あじわいキノコ", count: 27 },
      ],
      baseEnergy: 25356,
      image: getRecipeImagePath("Scald Chunky Salad"),
    },

    {
      id: "S-027",
      name: {
        ja: "くさむすびサラダラップ",
        en: "Grass Knot Salad Wrap",
      },
      category: "salad",
      ingredients: [
        { name: "ひとくちナッツ", count: 30 },
        { name: "つやつやアボカド", count: 22 },
        { name: "あったかジンジャー", count: 36 },
        { name: "あんみんトマト", count: 33 },
      ],
      baseEnergy: 26350,
      image: getRecipeImagePath("Grass Knot Salad Wrap"),
    },

    {
      id: "D-001",
      name: {
        ja: "じゅくせいスイートポテト",
        en: "Fluffy Sweet Potatoes",
      },
      category: "dessert",
      ingredients: [
        { name: "ほっこりポテト", count: 9 },
        { name: "モーモーミルク", count: 5 },
      ],
      baseEnergy: 1907,
      image: getRecipeImagePath("Fluffy Sweet Potatoes"),
    },

    {
      id: "D-002",
      name: {
        ja: "ふくつのジンジャークッキー",
        en: "Steadfast Ginger Cookies",
      },
      category: "dessert",
      ingredients: [
        { name: "あまいミツ", count: 14 },
        { name: "あったかジンジャー", count: 12 },
        { name: "リラックスカカオ", count: 5 },
        { name: "とくせんエッグ", count: 4 },
      ],
      baseEnergy: 4921,
      image: getRecipeImagePath("Steadfast Ginger Cookies"),
    },

    {
      id: "D-003",
      name: {
        ja: "とくせんリンゴジュース",
        en: "Fancy Apple Juice",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 8 },
      ],
      baseEnergy: 855,
      image: getRecipeImagePath("Fancy Apple Juice"),
    },

    {
      id: "D-004",
      name: {
        ja: "クラフトサイコソーダ",
        en: "Craft Soda Pop",
      },
      category: "dessert",
      ingredients: [
        { name: "あまいミツ", count: 9 },
      ],
      baseEnergy: 1079,
      image: getRecipeImagePath("Craft Soda Pop"),
    },

    {
      id: "D-005",
      name: {
        ja: "ひのこのジンジャーティー",
        en: "Ember Ginger Tea",
      },
      category: "dessert",
      ingredients: [
        { name: "あったかジンジャー", count: 9 },
        { name: "とくせんリンゴ", count: 7 },
      ],
      baseEnergy: 1913,
      image: getRecipeImagePath("Ember Ginger Tea"),
    },

    {
      id: "D-006",
      name: {
        ja: "プリンのプリンアラモード",
        en: "Jigglypuff's Fruity Flan",
      },
      category: "dessert",
      ingredients: [
        { name: "あまいミツ", count: 20 },
        { name: "とくせんエッグ", count: 15 },
        { name: "モーモーミルク", count: 10 },
        { name: "とくせんリンゴ", count: 10 },
      ],
      baseEnergy: 7594,
      image: getRecipeImagePath("Jigglypuff's Fruity Flan"),
    },

    {
      id: "D-007",
      name: {
        ja: "あくまのキッスフルーツオレ",
        en: "Lovely Kiss Smoothie",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 11 },
        { name: "モーモーミルク", count: 9 },
        { name: "あまいミツ", count: 7 },
        { name: "リラックスカカオ", count: 8 },
      ],
      baseEnergy: 4734,
      image: getRecipeImagePath("Lovely Kiss Smoothie"),
    },

    {
      id: "D-008",
      name: {
        ja: "ねがいごとアップルパイ",
        en: "Lucky Chant Apple Pie",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 12 },
        { name: "モーモーミルク", count: 4 },
      ],
      baseEnergy: 1748,
      image: getRecipeImagePath("Lucky Chant Apple Pie"),
    },

    {
      id: "D-009",
      name: {
        ja: "ネロリのデトックスティー",
        en: "Neroli's Restorative Tea",
      },
      category: "dessert",
      ingredients: [
        { name: "あったかジンジャー", count: 11 },
        { name: "とくせんリンゴ", count: 15 },
        { name: "あじわいキノコ", count: 9 },
      ],
      baseEnergy: 5065,
      image: getRecipeImagePath("Neroli's Restorative Tea"),
    },

    {
      id: "D-010",
      name: {
        ja: "あまいかおりチョコケーキ",
        en: "Sweet Scent Chocolate Cake",
      },
      category: "dessert",
      ingredients: [
        { name: "あまいミツ", count: 9 },
        { name: "リラックスカカオ", count: 8 },
        { name: "モーモーミルク", count: 7 },
      ],
      baseEnergy: 3378,
      image: getRecipeImagePath("Sweet Scent Chocolate Cake"),
    },

    {
      id: "D-011",
      name: {
        ja: "モーモーホットミルク",
        en: "Warm Moomoo Milk",
      },
      category: "dessert",
      ingredients: [
        { name: "モーモーミルク", count: 7 },
      ],
      baseEnergy: 814,
      image: getRecipeImagePath("Warm Moomoo Milk"),
    },

    {
      id: "D-012",
      name: {
        ja: "マイペースやさいジュース",
        en: "Stalwart Vegetable Juice",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんエッグ", count: 8 },
        { name: "ワカクサ大豆", count: 7 },
      ],
      baseEnergy: 1924,
      image: getRecipeImagePath("Stalwart Vegetable Juice"),
    },

    {
      id: "D-013",
      name: {
        ja: "はりきりプロテインスムージー",
        en: "Hustle Protein Smoothie",
      },
      category: "dessert",
      ingredients: [
        { name: "ワカクサ大豆", count: 15 },
        { name: "リラックスカカオ", count: 8 },
      ],
      baseEnergy: 3168,
      image: getRecipeImagePath("Hustle Protein Smoothie"),
    },

    {
      id: "D-014",
      name: {
        ja: "かるわざソイケーキ",
        en: "Cloud Nine Soy Cake",
      },
      category: "dessert",
      ingredients: [
        { name: "あんみんトマト", count: 9 },
        { name: "とくせんリンゴ", count: 7 },
      ],
      baseEnergy: 1924,
      image: getRecipeImagePath("Cloud Nine Soy Cake"),
    },

    {
      id: "D-015",
      name: {
        ja: "おおきいマラサダ",
        en: "Big Malasada",
      },
      category: "dessert",
      ingredients: [
        { name: "ピュアなオイル", count: 10 },
        { name: "モーモーミルク", count: 7 },
        { name: "あまいミツ", count: 6 },
      ],
      baseEnergy: 3015,
      image: getRecipeImagePath("Big Malasada"),
    },

    {
      id: "D-016",
      name: {
        ja: "ちからもちソイドーナッツ",
        en: "Huge Power Soy Donuts",
      },
      category: "dessert",
      ingredients: [
        { name: "ピュアなオイル", count: 12 },
        { name: "ワカクサ大豆", count: 16 },
        { name: "リラックスカカオ", count: 7 },
      ],
      baseEnergy: 5547,
      image: getRecipeImagePath("Huge Power Soy Donuts"),
    },

    {
      id: "D-017",
      name: {
        ja: "だいばくはつポップコーン",
        en: "Explosion Popcorn",
      },
      category: "dessert",
      ingredients: [
        { name: "ワカクサコーン", count: 15 },
        { name: "ピュアなオイル", count: 14 },
        { name: "モーモーミルク", count: 7 },
      ],
      baseEnergy: 6048,
      image: getRecipeImagePath("Explosion Popcorn"),
    },

    {
      id: "D-018",
      name: {
        ja: "おちゃかいコーンスコーン",
        en: "Teatime Corns Cones",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 20 },
        { name: "あったかジンジャー", count: 20 },
        { name: "ワカクサコーン", count: 18 },
        { name: "モーモーミルク", count: 9 },
      ],
      baseEnergy: 10925,
      image: getRecipeImagePath("Teatime Corns Cones"),
    },

    {
      id: "D-019",
      name: {
        ja: "はなびらのまいチョコタルト",
        en: "Petal Dance Chocolate Tart",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 11 },
        { name: "リラックスカカオ", count: 11 },
      ],
      baseEnergy: 3314,
      image: getRecipeImagePath("Petal Dance Chocolate Tart"),
    },

    {
      id: "D-020",
      name: {
        ja: "フラワーギフトマカロン",
        en: "Flower Gift Macarons",
      },
      category: "dessert",
      ingredients: [
        { name: "リラックスカカオ", count: 25 },
        { name: "とくせんエッグ", count: 25 },
        { name: "あまいミツ", count: 17 },
        { name: "モーモーミルク", count: 10 },
      ],
      baseEnergy: 13834,
      image: getRecipeImagePath("Flower Gift Macarons"),
    },

    {
      id: "D-021",
      name: {
        ja: "はやおきコーヒーゼリー",
        en: "Early Bird Coffee Jelly",
      },
      category: "dessert",
      ingredients: [
        { name: "めざましコーヒー", count: 16 },
        { name: "モーモーミルク", count: 14 },
        { name: "あまいミツ", count: 12 },
      ],
      baseEnergy: 6793,
      image: getRecipeImagePath("Early Bird Coffee Jelly"),
    },

    {
      id: "D-022",
      name: {
        ja: "スパークスパイクコーラ",
        en: "Zing Zap Spiced Cola",
      },
      category: "dessert",
      ingredients: [
        { name: "とくせんリンゴ", count: 35 },
        { name: "あったかジンジャー", count: 20 },
        { name: "ふといながねぎ", count: 20 },
        { name: "めざましコーヒー", count: 12 },
      ],
      baseEnergy: 17494,
      image: getRecipeImagePath("Zing Zap Spiced Cola"),
    },

    {
      id: "D-023",
      name: {
        ja: "かたやぶりコーンティラミス",
        en: "Mold Breaker Corn Tiramisu",
      },
      category: "dessert",
      ingredients: [
        { name: "めざましコーヒー", count: 14 },
        { name: "ワカクサコーン", count: 14 },
        { name: "モーモーミルク", count: 12 },
      ],
      baseEnergy: 7125,
      image: getRecipeImagePath("Mold Breaker Corn Tiramisu"),
    },

    {
      id: "D-024",
      name: {
        ja: "ドオーのエクレア",
        en: "Clodsire Éclair",
      },
      category: "dessert",
      ingredients: [
        { name: "リラックスカカオ", count: 30 },
        { name: "モーモーミルク", count: 26 },
        { name: "めざましコーヒー", count: 24 },
        { name: "あまいミツ", count: 22 },
      ],
      baseEnergy: 20885,
      image: getRecipeImagePath("Clodsire Éclair"),
    },

    {
      id: "D-025",
      name: {
        ja: "ドキドキこわいかおパンケーキ",
        en: "Scary Face Pancakes",
      },
      category: "dessert",
      ingredients: [
        { name: "ずっしりカボチャ", count: 18 },
        { name: "とくせんエッグ", count: 24 },
        { name: "あまいミツ", count: 32 },
        { name: "あんみんトマト", count: 29 },
      ],
      baseEnergy: 24354,
      image: getRecipeImagePath("Scary Face Pancakes"),
    },

    {
      id: "D-026",
      name: {
        ja: "グラスミキサースムージー",
        en: "Leaf Tornado Smoothie",
      },
      category: "dessert",
      ingredients: [
        { name: "つやつやアボカド", count: 18 },
        { name: "あんみんトマト", count: 16 },
        { name: "モーモーミルク", count: 14 },
      ],
      baseEnergy: 8165,
      image: getRecipeImagePath("Leaf Tornado Smoothie"),
    },

    {
      id: "D-027",
      name: {
        ja: "みつあつめチョコワッフル",
        en: "Honey Gather Chocolate Waffles",
      },
      category: "dessert",
      ingredients: [
        { name: "あまいミツ", count: 38 },
        { name: "ワカクサコーン", count: 28 },
        { name: "ピュアなオイル", count: 28 },
        { name: "リラックスカカオ", count: 21 },
      ],
      baseEnergy: 25484,
      image: getRecipeImagePath("Honey Gather Chocolate Waffles"),
    },

    {
      id: "D-028",
      name: {
        ja: "おいしいシッポロールケーキ",
        en: "Slowpoke Tail Roll Cake",
      },
      category: "dessert",
      ingredients: [
        { name: "ひとくちナッツ", count: 26 },
        { name: "おいしいシッポ", count: 10 },
        { name: "ワカクサ大豆", count: 22 },
        { name: "とくせんエッグ", count: 33 },
      ],
      baseEnergy: 19846,
      image: getRecipeImagePath("Slowpoke Tail Roll Cake"),
    },
  ],

  categories: {
    curry: "カレー・シチュー",
    salad: "サラダ",
    dessert: "デザート・ドリンク",
  },

  // ② レシピレベルボーナス（単位%）
  levelBonuses: {
    1: 0,
    2: 2,
    3: 4,
    4: 6,
    5: 8,
  },

  // ③ ROUND(レシピ基本エナジー × (1 + レシピレベルボーナス), 0)
  calculateDisplayEnergy(baseEnergy, level) {
    if (!Number.isSafeInteger(baseEnergy) || baseEnergy < 0) {
      throw new RangeError("baseEnergy は0以上の整数を指定してください。");
    }
    if (!Number.isInteger(level) || !Object.hasOwn(this.levelBonuses, level)) {
      throw new RangeError(`レシピLv.${level} のボーナスは未登録です。`);
    }
    return Math.round(baseEnergy * (1 + this.levelBonuses[level] / 100));
  },

  getRecipeById(id) {
    return this.recipes.find(recipe => recipe.id === id) ?? null;
  },

  calculateRecipeEnergy(id, level) {
    const recipe = this.getRecipeById(id);
    if (!recipe) throw new Error(`料理ID「${id}」が見つかりません。`);
    return this.calculateDisplayEnergy(recipe.baseEnergy, level);
  },
};

// 使用例
// recipeData.getRecipeById("S-027").image
// recipeData.calculateRecipeEnergy("S-027", 5) // 28458
