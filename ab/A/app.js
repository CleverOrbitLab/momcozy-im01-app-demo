const split=false;
const variant='A'
const tourParams=new URLSearchParams(location.search)
const demoTour=tourParams.get('tour')
const demoStorage=demoTour?sessionStorage:localStorage;
const account = demoTour?'B': sessionStorage.getItem("preview-A-account") === "B" ? "B" : "A";
const STORAGE_KEY = demoTour?'im01-tour-'+demoTour+'-'+tourParams.get('run'):"review-v167-A" + (account === "B" ? "-B" : "");
const accountSwitch = document.querySelector("#account-switch");
accountSwitch.textContent = account==="A"?"演示账号 A":"演示账号 B";
accountSwitch.onclick = () => {
  sessionStorage.setItem("preview-A-account", account === "A" ? "B" : "A");
  location.replace(location.pathname + location.search + "#icecream-mine");
  location.reload();
};
const MAKING_STEPS = ["make-recipe", "make-portion"];
const MAKING_PAGE = { titleZh: "制作冰淇淋", titleEn: "Make ice cream", showFreezeShelf: false };
const DEFAULT_MAKING_PORTION = "500";
const DEFAULT_CUSTOM_MAKING_PORTION = "2000";
const MAKING_PORTIONS = ["250", "500", "1000", "1500"];
function parseMakingPortion(value) {
  const text = String(value ?? "").trim();
  const ml = Number(text);
  return /^[0-9]+$/.test(text) && Number.isSafeInteger(ml) && ml > 0 ? String(ml) : null;
}

const DEFAULT_FREEZE_HOURS = 24;
const FREEZE_MS = DEFAULT_FREEZE_HOURS * 3_600_000;


const groups = {
  app: ["APP 一级入口", "App entry"],
  device: ["设备与杯子", "Device & cups"],
  recipe: ["食谱中心", "Recipes"],
  making: ["制作闭环", "Making flow"],
  record: ["制作记录", "Records"],
  support: ["使用与支持", "Help & support"],
  community: ["社区内容", "Community"],

  mine: ["我的相关资产", "My assets"],
  delivery: ["交付说明", "Delivery"],
};

const routes = [
  route("home", "app", "APP", "首页", "Home", "Momcozy APP → 首页", "Momcozy App → Home", "综合任务提醒与内容入口。", "Cross-product reminders and content entry."),
  route("devices", "app", "APP", "设备", "Devices", "Momcozy APP → 设备", "Momcozy App → Devices", "冰淇淋机的唯一核心入口。", "The primary entry to the ice cream maker."),
  route("devices-empty", "device", "V1.0", "设备空态预览", "Empty devices preview", "设备 → 尚未添加设备", "Devices → No devices yet", "仅预览空态，不修改已有设备和制作记录。", "Preview the empty state without changing saved devices or batches."),
  route("device-product", "device", "V1.0", "了解设备", "Explore device", "设备推荐 / 设备分类 → 产品介绍", "Recommendations / Catalog → Product introduction", "查看产品介绍并返回选择设备。", "Explore a product and return to device selection."),
  route("add-device", "device", "V1.0", "添加设备", "Add device", "设备 → 添加 IM01", "Devices → Add IM01", "手动添加设备入口，无需配网或绑定。", "Add the device entry manually, without pairing or binding."),
  route("add-icecream", "device", "V1.0", "添加冰淇淋机", "Add ice cream maker", "添加设备 → IM01 → 功能介绍", "Add device → IM01 → Introduction", "了解食谱、制作记录和杯子管理，再确认添加。", "Explore recipes, batch logs, and cup management before adding."),
  route("community", "app", "V1.1", "社区", "Community", "Momcozy APP → 社区", "Momcozy App → Community", "承接评论、成果分享与受控内容生态。", "Hosts comments, sharing, and moderated content."),
  route("mine", "app", "V1.0", "我的", "Me", "Momcozy APP → 我的", "Momcozy App → Me", "管理 Momcozy APP 全部个人、家庭与设备资产。", "Manages personal, household, and device assets across the Momcozy App."),

  route("icecream", "device", "V1.0", "冰淇淋机详情", "Ice cream maker", "设备 → 冰淇淋机卡片 → 详情", "Devices → Ice cream maker card → Detail", "顶部展示冷冻进度，推荐食谱下方可查看制作历史。", "Freezing status appears at the top, with making history below recommended recipes."),
  route("icecream-mine", "device", "V1.0", "冰淇淋机个人空间", "Ice cream maker · My", "设备 → 冰淇淋机详情 → 我的", "Devices → Ice cream maker → My", "仅聚合 IM01 相关的杯子、制作历史、食谱。", "Contains only cups, making history and recipes related to IM01."),
  route("tasks", "device", "V1.0", "全部当前任务", "Current tasks", "冰淇淋机详情 → 当前制作任务", "Ice cream maker → Current tasks", "按下一步动作排列所有活动批次。", "Orders active batches by the next required action."),
  route("cups", "device", "V1.0", "我的杯子", "My cups", "冰淇淋机详情 → 我的杯子 → 管理", "Ice cream maker → My cups → Manage", "杯子的基础增删查改与制作历史入口。", "Basic cup management and access to cup history."),
  route("cup-detail", "device", "V1.0", "杯子详情", "Cup detail", "杯子管理 → 选中杯子", "Cup management → Selected cup", "查看杯子基础资料与该杯制作历史。", "Shows basic cup details and making history for that cup."),
  route("cup-edit", "device", "V1.0", "编辑杯子", "Edit cup", "杯子管理 → 编辑杯子资料", "Cup management → Edit cup details", "仅编辑杯子名称与识别颜色。", "Edits only the cup name and identification color."),

  route("recipes", "recipe", "V1.0", "食谱分类", "Recipe categories", "冰淇淋机详情 → 全部食谱", "Ice cream maker → All recipes", "浏览食谱分类、我的收藏和我的制作。", "Browse recipe categories, favorites, and recipes you’ve made."),
  route("recipe-results", "recipe", "V1.0", "食谱结果", "Recipe results", "食谱中心 → 分类/搜索结果", "Recipe center → Results", "按名称、食材、饮食偏好与机器程序查找食谱。", "Find recipes by name, ingredient, dietary preference, and machine program."),
  route("recipe-search", "recipe", "V1.0", "搜索食谱", "Search recipes", "食谱中心 → 搜索", "Recipe center → Search", "支持按食谱名称与食材搜索。", "Search by recipe name or ingredient."),
  route("recipe-filter", "recipe", "V1.0", "食谱筛选", "Recipe filters", "食谱结果 → 筛选", "Recipe results → Filters", "筛选收藏、已制作、食谱标签和冰品种类。", "Filter by favorites, previously prepared recipes, tags, and dessert types."),
  route("recipe-detail", "recipe", "V1.0", "食谱详情", "Recipe detail", "食谱列表 → 食谱详情", "Recipe list → Recipe detail", "食材换算、适用性、步骤和本机程序指导。", "Ingredient scaling, suitability, steps, and on-device program guidance."),
  route("favorites", "recipe", "V1.0", "我的收藏", "Favorites", "我的 → 收藏", "Me → Favorites", "集中查看已收藏食谱。", "View saved recipes in one place."),
  route("recent", "recipe", "V1.0", "最近查看", "Recently viewed", "我的 → 最近查看", "Me → Recently viewed", "快速回到近期查看过的食谱。", "Quickly return to recently viewed recipes."),

  route("make-ingredients", "making", "V1.0", "按食材找食谱", "Find recipes by ingredient", "IM01 → 制作冰淇淋", "IM01 → New batch", "根据已有食材匹配食谱。", "Match recipes using available ingredients."),
  route("make-recipe", "making", "V1.0", "选择食谱", "Choose recipe", "制作流程 → 选择食谱", "Making flow → Choose recipe", "选择食谱并查看潜在过敏原提示。", "Choose a recipe and review its potential allergen notice."),
  route("make-portion", "making", "V1.0", "确认分量并备料", "Choose batch size & prepare", "制作流程 → 确认分量并备料", "Making flow → Choose batch size & prepare", "选分量、备料装杯，确认冷冻后立即计时。", "Choose a batch size, prepare and fill, then confirm to start the freezer timer."),
  route("freeze-tasks", "device", "V1.0", "冷冻任务", "Freezing batches", "顶部完成时间 → 全部冷冻任务", "Top freeze status → All freezing batches", "按预计到点时间查看各批次。", "View batches in order of their expected finish times."),
  route("freeze-countdown", "device", "V1.0", "批次状态", "Batch status", "制作任务 → 冷冻进度或到时指引", "Making task → Freezing or estimated ready", "作为活动任务状态页查看预计倒计时和下一步。", "Shows the countdown and next action as an active task status."),

  route("records", "record", "V1.0", "制作记录", "Making records", "冰淇淋机详情/我的 → 制作记录", "Ice cream maker/Me → Records", "按时间或食谱查看冷冻到时的制作记录。", "Browse records of batches whose freezer timer ended, by time or recipe."),
  route("record-detail", "record", "V1.0", "制作记录详情", "Record detail", "制作记录 → 历史批次", "Records → Historical batch", "保留食谱版本和制作快照。", "Keeps the recipe version and batch snapshot."),

  route("support", "support", "V1.0", "设备助手", "Device assistant", "冰淇淋机详情 → 设备助手", "Ice cream maker → Device assistant", "常见使用问题、操作指引与人工客服。", "Common questions, operating guides, and support."),
  route("support-guide", "support", "V1.0", "设备使用指引", "Device guide", "设备助手 → 步骤指引", "Device assistant → Step guide", "操作示意、如何操作与注意事项。", "Illustration, how-to instructions, and precautions."),
  route("support-ai", "support", "V1.0", "CozyAI", "CozyAI", "设备助手 → Ask CozyAI", "Device assistant → Ask CozyAI", "设备问答交互演示。", "Device Q&A interaction demo."),
  route("parts", "support", "V1.0", "部件识别", "Parts guide", "使用帮助 → 部件识别", "Help → Parts", "识别主机、杯盖、刀轴和配件。", "Identifies the unit, lids, paddle, and accessories."),
  route("install", "support", "V1.0", "安装教程", "Assembly tutorial", "使用帮助 → 安装教程", "Help → Assembly", "装刀、放杯、锁盖与机头到位。", "Paddle, cup, lid, and head assembly."),
  route("programs", "support", "V1.0", "程序说明", "Program guide", "使用帮助 → 基础操作", "Help → Basic operation", "说明 8 个主程序、份量与暂停。", "Explains eight programs, portions, and pause."),
  route("faq", "support", "V1.0", "问题与错误帮助", "Issue & error help", "使用帮助 → FAQ/错误码", "Help → FAQ/error codes", "由用户主动选择错误码或问题现象。", "The user selects an error code or symptom."),
  route("risk", "support", "V1.0", "停止使用提示", "Stop-use guidance", "使用帮助 → 高风险情况", "Help → High-risk situations", "异常过热、异味或部件损伤时停止使用。", "Stop using the product for overheating, odor, or damage."),
  route("contact", "support", "V1.0", "客服与售后", "Support & service", "使用帮助/我的 → 客服", "Help/Me → Support", "问题类型、型号信息与人工支持。", "Issue type, model information, and human support."),

  route("comments", "community", "V1.1", "食谱评论", "Recipe comments", "社区/食谱详情 → 评论", "Community/Recipe detail → Comments", "评分、评论、点赞、举报与官方回复。", "Ratings, comments, likes, reports, and official replies."),
  route("share-result", "community", "V1.1", "分享制作成果", "Share result", "制作完成 → 分享", "Completed batch → Share", "生成可编辑的成果卡片。", "Creates an editable result card."),
  route("private-recipe", "community", "V1.5", "私有食谱", "Private recipe", "社区/我的 → 私有食谱", "Community/Me → Private recipe", "从历史批次创建个人版本。", "Creates a private version from a previous batch."),
  route("recipe-submit", "community", "V1.5", "原创食谱投稿", "Submit a recipe", "社区 → 食谱投稿", "Community → Submit recipe", "结构化填写并进入平台审核。", "Structured submission for platform review."),
  route("submit-status", "community", "V1.5", "投稿审核状态", "Submission status", "原创食谱 → 审核进度", "Submitted recipe → Review status", "展示审核、试做验证与发布节点。", "Shows review, test-kitchen validation, and publishing."),




  route("page-map", "delivery", "说明", "页面地图", "Page map", "交付范围与版本边界", "Delivery scope and version boundary", "全部页面与功能框架节点的对应关系。", "Mapping between every screen and the functional framework."),
  route("prepared-recipes", "recipe", "V1.0", "我做过的", "Recipes I’ve made", "我的 → 我做过的", "Me → Recipes I’ve made", "查看已计入制作次数的食谱。", "View recipes from batches counted as made."),
  route("cup-timer", "device", "V1.0", "冷冻计时", "Manual timer", "我的 → 杯子管理 → 冷冻计时", "Me → Cup management → Manual timer", "开启 24 小时计时，可选择关联一个杯子。", "Start a 24-hour timer with an optional cup."),
  route("recipe-category-results", "recipe", "V1.0", "分类食谱", "Category recipes", "食谱分类 → 所选分类", "Recipe categories → Selected category", "查看所选分类下的全部匹配食谱。", "View every recipe in the selected category."),
];

function route(id, group, version, zh, en, nodeZh, nodeEn, noteZh, noteEn) {
  return { id, group, version, zh, en, nodeZh, nodeEn, noteZh, noteEn };
}

const CUP_COLOR_OPTIONS = [
  { value: "#d95b63", zh: "珊瑚红", en: "Coral red" },
  { value: "#eb923f", zh: "暖橙", en: "Warm orange" },
  { value: "#dfbd42", zh: "柠檬黄", en: "Lemon yellow" },
  { value: "#4c9872", zh: "森林绿", en: "Forest green" },
  { value: "#49a7ae", zh: "青蓝", en: "Teal" },
  { value: "#5d82ae", zh: "湖水蓝", en: "Lake blue" },
  { value: "#9b83bd", zh: "雾紫", en: "Mist purple" },
  { value: "#dc8eae", zh: "樱花粉", en: "Blossom pink" },
  { value: "#d39a65", zh: "蜂蜜棕", en: "Honey brown" },
  { value: "#8c929d", zh: "岩石灰", en: "Stone gray" },
];

const CUP_DEFINITIONS = {
  "cup-1": { cupId: "CUP 1", color: "#4c9872", count: "12", noteZh: "Mia 常用杯", noteEn: "Usually used for Mia" },
  "cup-2": { cupId: "CUP 2", color: "#d39a65", count: "9", noteZh: "家庭分享常用杯", noteEn: "Usually used for family sharing" },
  "cup-3": { cupId: "CUP 3", color: "#9b83bd", count: "11", noteZh: "备用杯", noteEn: "Spare cup" },
};

const CUP_STATUS_META = {
  available: { zh: "空闲", en: "Available", tone: "available" },
  preparing: { zh: "备料中", en: "Preparing", tone: "info" },
  freezing: { zh: "冷冻中", en: "Freezing", tone: "info" },
  ready: { zh: "可上机制作", en: "Ready to process", tone: "success" },
};

const BATCH_RECIPE_SUGGESTIONS = [
  { zh: "草莓酸奶冰淇淋", en: "Strawberry yogurt ice cream", metaZh: "草莓 · 酸奶 · 250 mL", metaEn: "Strawberry · Yogurt · 250 mL", keywords: "草莓 酸奶 乳制品 strawberry yogurt dairy" },
  { zh: "蓝莓希腊酸奶冰淇淋", en: "Blueberry Greek yogurt ice cream", metaZh: "蓝莓 · 高蛋白 · 250 mL", metaEn: "Blueberry · High protein · 250 mL", keywords: "蓝莓 希腊酸奶 高蛋白 blueberry greek yogurt protein" },
  { zh: "芒果椰乳雪葩", en: "Mango coconut sorbet", metaZh: "芒果 · 椰乳 · 无乳制品", metaEn: "Mango · Coconut milk · Dairy-free", keywords: "芒果 椰乳 无乳制品 mango coconut dairy-free" },
  { zh: "牛油果香蕉冰淇淋", en: "Avocado banana ice cream", metaZh: "牛油果 · 香蕉 · 低添加糖", metaEn: "Avocado · Banana · Low added sugar", keywords: "牛油果 香蕉 宝宝 低糖 avocado banana baby low sugar" },
  { zh: "香蕉可可燕麦冰淇淋", en: "Banana cocoa oat ice cream", metaZh: "香蕉 · 可可 · 燕麦", metaEn: "Banana · Cocoa · Oat", keywords: "香蕉 可可 燕麦 无乳 banana cocoa oat" },
  { zh: "香草牛奶冰淇淋", en: "Vanilla milk ice cream", metaZh: "香草 · 牛奶 · 家庭分享", metaEn: "Vanilla · Milk · Family sharing", keywords: "香草 牛奶 经典 家庭 vanilla milk classic family" },
];

const DEFAULT_CUP_RUNTIME = {
  status: "available",
  recipeZh: "",
  recipeEn: "",
  member: "",
  portion: "",
  freezeRemaining: "",
};

function createCupRuntime(savedRuntime = {}) {
  return Object.fromEntries(Object.keys(CUP_DEFINITIONS).map(id =>
    [id, { ...DEFAULT_CUP_RUNTIME, ...savedRuntime?.[id] }]));
}

const initialRoute = window.location.hash.slice(1);
const initialUrl = new URL(window.location.href);

const startNewBatchFromLink = initialRoute === "make-recipe" && initialUrl.searchParams.has("newBatch");
if (startNewBatchFromLink) {
  initialUrl.searchParams.delete("newBatch");
  window.history.replaceState(null, "", initialUrl);
}
function resolveLegacyRoute(route) {
  if (route === "remaining") return "cup-detail";
  if (route === "recipe-categories") return "recipes";
  if (["machine-program", "freeze-confirm"].includes(route)) return "freeze-countdown";
  return route;
}

if (resolveLegacyRoute(initialRoute) !== initialRoute) {
  window.history.replaceState(null, "", `#${resolveLegacyRoute(initialRoute)}`);
}
const saved = JSON.parse(demoStorage.getItem(STORAGE_KEY) || "{}");
if (saved.cupDefinitions) {
  Object.keys(CUP_DEFINITIONS).forEach((id) => delete CUP_DEFINITIONS[id]);
  Object.assign(CUP_DEFINITIONS, saved.cupDefinitions);
}
const state = {
  route: window.location.hash.slice(1) || "icecream",
  lang: saved.lang === "en" ? "en" : "zh",
  theme: saved.theme === "dark" ? "dark" : "light",
  version: "all",
  search: "",
  batchRecipeIndex: Number.isInteger(saved.batchRecipeIndex) && BATCH_RECIPE_SUGGESTIONS[saved.batchRecipeIndex] ? saved.batchRecipeIndex : 0,
  selectedBatchId: typeof saved.selectedBatchId === "string" ? saved.selectedBatchId : "",
  batches: saved.batches || {},
  ingredientSelection: new Set(),
  firstPresetIngredient: null,
  customIngredients: Array.isArray(saved.customIngredients) ? saved.customIngredients.filter((name) => typeof name === "string" && name.trim()) : [],
  managingIngredients: false,
  editingIngredient: null,
  makingPortion: parseMakingPortion(saved.makingPortion) ?? DEFAULT_MAKING_PORTION,
  customMakingPortion: saved.customMakingPortion === true || !MAKING_PORTIONS.includes(parseMakingPortion(saved.makingPortion) ?? DEFAULT_MAKING_PORTION),
  customPortionDraft: null,
  makingCupIds: Array.isArray(saved.makingCupIds) ? saved.makingCupIds.filter((id) => CUP_DEFINITIONS[id]) : [],
  recipeShelf: "all",
  recipeType: "",
  makingRecipeType: "",
  detailRecipeIndex: saved.batchRecipeIndex || 0,
  recipeQuery: "",
  recipeResultsFiltered: false,
  recipeSearchDraft: "",
  recipeSearchOrigin: "recipes",
  recipeBrowseKey: "",
  recipeBrowseSection: "all",
  batchSearchOpen: false,
  batchSearchResults: false,
  recipeHistoryEditing: false,
  recipeOrigin: "recipes",
  lastCompletedRecipeIndex: saved.lastCompletedRecipeIndex ?? null,
  recipeSearchHistory: saved.recipeSearchHistory || [],
  records: saved.records || [],
  recordId: "",
  recordHistoryView: "time",
  recordHistoryOrder: "newest",
  recordRecipeOrder: "most",
  expandedRecordRecipes: new Set(),
  deviceAdded: saved.deviceAdded ?? Boolean(saved.cupRuntime),
  memberId: "mia",
  memberProfiles: saved.memberProfiles || [
    {id: "mia", name: "Mia", allergens: ["peanut"], preference: "", age: "12–24"},
    {id: "hui", name: "Lucky", allergens: ["peanut"], preference: "", age: "2+"},
    {id: "noah", name: "Noah", allergens: [], preference: "", age: "2+"},
  ],
  portion: saved.portion || "250",
  cup: CUP_DEFINITIONS[saved.cup] ? saved.cup : Object.keys(CUP_DEFINITIONS)[0],
  timerCup: CUP_DEFINITIONS[saved.timerCup] ? saved.timerCup : Object.keys(CUP_DEFINITIONS)[0],
  cupTimers: saved.cupTimers && typeof saved.cupTimers === "object" && !Array.isArray(saved.cupTimers) ? saved.cupTimers : {},
  member: saved.member || "mia",
  selectedMemberIds: Array.isArray(saved.selectedMemberIds) ? saved.selectedMemberIds : [saved.member || "mia"],
  favorite: saved.favorite ?? true,
  favoriteRecipes: saved.favoriteRecipes || (saved.favorite === false ? [] : [0]),
  recentRecipes: saved.recentRecipes || [],
  rating: saved.rating || 5,
  prepSteps: new Set(saved.prepSteps || [0, 1]),
  errorCode: saved.errorCode || "E03",
  returnRoute: saved.returnRoute || "",
  filters: new Set((saved.filters || []).filter((filter) => ["low-sugar", "no-added-sugar", "high-protein", "fruit-only", "vegan", "dairy-free", "ice-cream", "sorbet", "lite"].includes(filter))),
  cupProfiles: saved.cupProfiles || {},
  cupRuntime: createCupRuntime(saved.cupRuntime),
};

const app = document.querySelector("#app");
const catalogNav = document.querySelector("#catalog-nav");
const pageSearch = document.querySelector("#page-search");
const versionFilter = document.querySelector("#version-filter");
const toast = document.querySelector("#toast");
let toastTimer;
const freezeCompletionNotices = [];
let activeConfirmation = null;
state.selectedMemberIds = state.selectedMemberIds.includes("family")
  ? state.memberProfiles.map((member) => member.id)
  : [...new Set(state.selectedMemberIds)].filter((id) => state.memberProfiles.some((member) => member.id === id));

let lastRenderedRoute = null;
let navigationTrail = [];
let navigationCurrent = null;
let navigationRestoring = false;
try {
  const navigation = JSON.parse(sessionStorage.getItem(`${STORAGE_KEY}-navigation`) || "null");
  if (navigation?.current?.route === state.route && Array.isArray(navigation.trail)) {
    navigationTrail = navigation.trail;
    navigationCurrent = navigation.current;
  }
} catch {}


function formatDateTimeInput(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function T(zh, en) {
  return state.lang === "zh" ? zh : en;
}

function formatCompactTime(value) {
  const date = new Date(value);
  if (value == null || Number.isNaN(date.getTime())) return T("未记录时间", "Time not recorded");
  const pad = (number) => String(number).padStart(2, "0");
  const day = `${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
  if (typeof value === "string" && !/\d{1,2}:\d{2}/.test(value)) return day;
  return `${day} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function saveState() {
  demoStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      lang: state.lang,
      theme: state.theme,
      portion: state.portion,
      batchRecipeIndex: state.batchRecipeIndex,
      selectedBatchId: state.selectedBatchId,
      batches: state.batches,
      makingPortion: state.makingPortion,
      customMakingPortion: state.customMakingPortion,
      makingCupIds: state.makingCupIds,
      lastCompletedRecipeIndex: state.lastCompletedRecipeIndex,
      recipeSearchHistory: state.recipeSearchHistory,
      customIngredients: state.customIngredients,
      records: state.records,
      deviceAdded: state.deviceAdded,
      memberProfiles: state.memberProfiles,
      cupDefinitions: CUP_DEFINITIONS,
      cup: state.cup,
      timerCup: state.timerCup,
      cupTimers: state.cupTimers,
      member: state.member,
      selectedMemberIds: state.selectedMemberIds,
      favorite: state.favorite,
      favoriteRecipes: state.favoriteRecipes,
      recentRecipes: state.recentRecipes,
      rating: state.rating,
      prepSteps: [...state.prepSteps],
      errorCode: state.errorCode,
      returnRoute: state.returnRoute,
      filters: [...state.filters],
      cupProfiles: state.cupProfiles,
      cupRuntime: state.cupRuntime,
    }),
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function recordCupIds(record) {
  return record.cupIds ?? [];
}

function recordsForCup(id) {
  return state.records.filter((record) => recordCupIds(record).includes(id));
}

function cupDisplayName(id) {
  return state.cupProfiles[id]?.name || CUP_DEFINITIONS[id]?.cupId;
}

function cupNameTaken(name, exceptId) {
  const nameKey = (value) => value.normalize("NFKC").trim().toLowerCase();
  const key = nameKey(name);
  return Object.keys(CUP_DEFINITIONS).some((id) => id !== exceptId && nameKey(cupDisplayName(id)) === key);
}

function getCupProfile(id) {
  const definition = CUP_DEFINITIONS[id] || Object.values(CUP_DEFINITIONS)[0];
  const savedProfile = state.cupProfiles[id] || {};
  const runtime = getCupRuntime(id);
  const color = savedProfile.color || definition.color;
  const colorOption = CUP_COLOR_OPTIONS.find((option) => option.value === color) || CUP_COLOR_OPTIONS[0];
  return {
    ...definition,
    ...savedProfile,
    color,
    name: cupDisplayName(id) || definition.cupId,
    count: String(visibleMakingHistory(recordsForCup(id)).length),
    note: Object.hasOwn(savedProfile, "note") ? savedProfile.note : T(definition.noteZh, definition.noteEn),
    colorLabelZh: colorOption.zh,
    colorLabelEn: colorOption.en,
    runtime,
  };
}

function getCupRuntime(id = state.cup) {
  return state.cupRuntime[id] || Object.values(state.cupRuntime)[0];
}

function updateCupRuntime(id, patch) {
  if (patch.status === "freezing" && !patch.freezeEndsAt) {
    const [hours, minutes] = (patch.freezeRemaining || "24:00").split(":").map(Number);
    patch = { ...patch, freezeEndsAt: Date.now() + (hours * 60 + minutes) * 60000 };
  } else if (patch.status && patch.status !== "freezing") {
    patch = { ...patch, freezeEndsAt: null };
  }
  state.cupRuntime = { ...state.cupRuntime, [id]: { ...getCupRuntime(id), ...patch } };
}

function formatCupFreezeRemaining(runtime, now = Date.now()) {
  const seconds = Math.max(0, Math.ceil((runtime.freezeEndsAt - now) / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, "0")).join(":");
}

// Ask only when the user starts a timer. The device owns permission.
function requestTimerPermission() {
  if (window.Notification?.permission !== "default") return;
  try {
    Notification.requestPermission()?.catch(() => {});
  } catch { /* Unsupported browsers still run the timer. */ }
}

function notifyEnd(task, name, manual = false) {
  if (window.Notification?.permission !== "granted") return;
  try {
    const tag = STORAGE_KEY + "-" + task.id + "-" + (task.endsAt || task.freezeEndsAt);
    const notice = new Notification(T("冷冻时间已到", "Freeze timer ended"), {
      tag, body: name + T(" · 请确认食材已完全冻实", " · Check that the mixture is fully frozen")
    });
    notice.onclick = () => {
      window.focus();
      if (manual) { supportGuideIndex = 5; navigate("support-guide"); }
      else { state.selectedBatchId = task.id; navigate("freeze-countdown"); }
      notice.close();
    };
  } catch { /* In-app completion stays available without browser notification support. */ }
}

function releaseBatch(batch, completed = false) {
  for (const id of batch.cupIds) {
    if (state.cupRuntime[id]?.batchId !== batch.id) continue;
    state.cupRuntime[id] = { ...DEFAULT_CUP_RUNTIME };
    if (completed) state.cupRuntime[id].lastFreeze = { recordId: batch.id, endsAt: batch.freezeEndsAt };
  }
  delete state.batches[batch.id];
}

function refreshCupFreezeCountdowns(sendNotifications = true) {
  const now = Date.now();
  let changed = false;
  const scrollTop = app.querySelector(".mobile-scroll")?.scrollTop;
  for (const batch of Object.values(state.batches)) {
    if (batch.freezeEndsAt <= now) {
      archiveFrozenBatch(batch);
      releaseBatch(batch, true);
      if (sendNotifications) notifyEnd(batch, batchDisplayName(batch));
      if (state.route === "icecream") showToast("冷冻到时，指引已存入制作历史", "Timer ended. See history for the guide.");
      else if (state.route !== "freeze-countdown") freezeCompletionNotices.push(batch);
      changed = true;
    }
    app.querySelectorAll(`[data-batch-freeze-countdown="${batch.id}"]`).forEach((element) => {
      element.textContent = formatCupFreezeRemaining(batch, now);
    });
  }
  for (const [id, runtime] of Object.entries(state.cupRuntime)) {
    if (runtime.status !== "freezing") continue;
    app.querySelectorAll(`[data-cup-freeze-countdown="${id}"]`).forEach((element) => {
      element.textContent = formatCupFreezeRemaining(getCupRuntime(id), now);
    });
  }
  if (changed) {
    saveState();
    if (activeConfirmation) {
      activeConfirmation.refreshPending = true;
      return;
    }
    if (!["devices", "icecream", "icecream-mine", "tasks", "freeze-tasks", "freeze-countdown", "cups", "cup-detail", "cup-timer", "records", "record-detail", "prepared-recipes"].includes(state.route)) {
      updateFreezeShelf();
      const picker = app.querySelector("[data-making-cup-picker]");
      if (picker) {
        for (const item of picker.querySelectorAll(".cup-status-pill")) {
          const id = item.closest("button").dataset.value;
          item.outerHTML = cupStatusPill(id);
        }
      }
      return;
    }
    const prepWasOpen = app.querySelector(".freeze-guides [data-prep-guide]")?.open;
    render();
    const prepGuide = app.querySelector(".freeze-guides [data-prep-guide]");
    if (prepWasOpen && prepGuide) prepGuide.open = true;
    if (scrollTop !== undefined) app.querySelector(".mobile-scroll")?.scrollTo(0, scrollTop);
  }
}

function getManualTimer(id) {
  const timer = state.cupTimers[id];
  return timer && Number.isFinite(timer.startedAt) && Number.isFinite(timer.endsAt) && Number.isFinite(timer.durationMinutes) ? timer : null;
}

function manualTimerDisplay(timer, now = Date.now()) {
  if (timer.completedAt || timer.endsAt <= now) return T("空闲", "Available");
  const seconds = Math.ceil((timer.endsAt - now) / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, "0")).join(":");
}

function refreshManualTimers(notify = true, sendNotifications = true) {
  const now = Date.now();
  const finished = [];
  for (const id of Object.keys(CUP_DEFINITIONS)) {
    const timer = getManualTimer(id);
    if (!timer) continue;
    const justFinished = !timer.completedAt && timer.endsAt <= now;
    if (justFinished) {
      const key=linkedTimerKey(id,timer)
      if(!preview.manual.some(r=>r.id===key)){
        const m=manual(key,timer.name||cupDisplayName(id),timer.endsAt)
        preview.manual.unshift({...m,cupName:timer.cupName||cupDisplayName(id)})
        persist()
      }
      state.cupRuntime[id] = { ...DEFAULT_CUP_RUNTIME, lastFreeze: { startedAt: timer.startedAt, endsAt: timer.endsAt } };
      delete state.cupTimers[id];
      if (sendNotifications) notifyEnd({ ...timer, id }, cupDisplayName(id), true);
      finished.push(cupDisplayName(id));
    }
    app.querySelectorAll(`[data-manual-timer="${id}"]`).forEach((element) => {
      const label = manualTimerDisplay(timer, now);
      if (element.textContent !== label) element.textContent = label;
    });
    const bar = app.querySelector(`[data-elapsed="${id}"]`);
    if (bar) bar.style.width = timerProgress(timer, now) + "%";
    if (justFinished && activeConfirmation && app.querySelector(".is-running[data-summary-cup]")?.dataset.summaryCup === id) {
      closeConfirmationDialog({refresh:false});
    }
    if (justFinished && state.route === "cup-timer" && id !== state.timerCup) {
      const label = app.querySelector(`[data-timer-cup-status="${id}"]`);
      if (label) label.textContent = T("空闲", "Available");
    }
  }
  if (!finished.length) return;
  saveState();
  if (!notify) return;
  if (activeConfirmation) activeConfirmation.refreshPending = true;
  const selectedEnded = state.route === "record-detail" || state.route === "cup-timer" || Boolean(app.querySelector(".last-freeze-layer"));
  if (!activeConfirmation && (selectedEnded || ["devices", "icecream", "cups", "cup-detail", "icecream-mine", "tasks", "freeze-tasks","records"].includes(state.route))) {
    const top = app.querySelector(".mobile-scroll")?.scrollTop || 0;
    const left = app.querySelector("#overview-cups")?.scrollLeft || 0;
    render();
    app.querySelector(".mobile-scroll")?.scrollTo(0, top);
    app.querySelector("#overview-cups")?.scrollTo(left, 0);
  } else {
    updateFreezeShelf();
    const picker = app.querySelector("[data-making-cup-picker]");
    if (picker) picker.innerHTML = makingCupPicker();
  }
  showToast(`${finished.join("、")} 计时结束，杯子已释放`, `${finished.join(", ")} timer ended. Cup released.`);
}

function manualTimerRunning(id) {
  const timer = getManualTimer(id);
  return timer && !timer.completedAt && timer.endsAt > Date.now();
}

// Manual freezes share the cup status and task shelf, but never enter recipe batches or history.
function hasManualFreeze(id) {
  return Boolean(getManualTimer(id)) && canReuseCupForMaking(getCupRuntime(id).status);
}

function cupStatus(id = state.cup) {
  if (hasManualFreeze(id)) {
    return manualTimerRunning(id) ? CUP_STATUS_META.freezing : CUP_STATUS_META.ready;
  }
  return CUP_STATUS_META[getCupRuntime(id).status] || CUP_STATUS_META.available;
}

function cupTarget(id = state.cup) {
  if (hasManualFreeze(id)) return "cup-timer";
  const status = getCupRuntime(id).status;
  if (status === "available") return "make-recipe";
  if (status === "preparing") return "make-portion";
  if (status === "freezing") return "freeze-countdown";
  if (status === "ready") return "freeze-countdown";
  return "cup-detail";
}

function cupAction(id = state.cup) {
  if (hasManualFreeze(id)) return manualTimerRunning(id) ? ["查看计时", "View timer"] : ["查看上机指引", "View machine guide"];
  const status = getCupRuntime(id).status;
  const actions = {
    available: ["开始制作", "Start making"],
    preparing: ["继续备料", "Continue prep"],
    freezing: ["查看进度", "View progress"],
    ready: ["查看上机步骤", "View processing steps"],
  };
  return actions[status] || actions.available;
}

function selectedMemberName() {
  return selectedMembers().map((member) => member.name).join("、");
}

function selectedMembers() {
  return state.memberProfiles.filter((member) => state.selectedMemberIds.includes(member.id));
}

function saveRecipeSearch() {
  const query = state.recipeQuery.trim();
  if (query) state.recipeSearchHistory = [query, ...state.recipeSearchHistory.filter((item) => item !== query)].slice(0, 8);
  saveState();
}

function detachCupFromBatch(cupId) {
  const batch = state.batches[getCupRuntime(cupId).batchId];
  if (!batch) return;
  batch.cupIds = batch.cupIds.filter(id => id !== cupId);
  if (!batch.cupIds.length) delete state.batches[batch.id];
  else batch.cupName = batch.cupIds.map(id => getCupProfile(id).name).join(", ");
}

// Only an elapsed recipe batch can create history. Cups and manual timers never write records.
function archiveFrozenBatch(batch) {
  if (batch.status !== "freezing" || !Number.isInteger(batch.recipeIndex) ||
      !Number.isFinite(batch.freezeEndsAt) || batch.freezeEndsAt > Date.now() ||
      state.records.some(record => record.id === batch.id)) return;
  const record = { ...batch, status: "ready", endedAt: new Date(batch.freezeEndsAt).toISOString() };
  state.records.push(record);
  state.records.sort((a, b) => recordMakingTime(b) - recordMakingTime(a));
  state.lastCompletedRecipeIndex = state.records[0].recipeIndex;
}

function renderAddDevice() {
  const productCard = (model, image) => `<button type="button" class="device-catalog-card" data-action="explore-device" data-value="${image}" aria-label="${T("了解", "Explore")} ${model}"><img src="../../assets/figma/device-catalog/${image}.png" alt="" /><span>${model}</span></button>`;
  return mobilePage({
    titleZh: "添加设备", titleEn: "Add device", back: "devices",
    pageClass: "add-device-catalog-page", showFreezeShelf: state.deviceAdded,
    body: `<div class="nearby-device-card"><strong>${T("附近设备", "Nearby Devices")}</strong><p>${T("暂无附近可连接的设备", "No nearby devices available")}</p></div>
      <section class="device-catalog-section"><h2>${T("吸奶器", "Breast Pump")}</h2><div class="device-catalog-grid">${productCard("Q1", "q1")}${productCard("M5", "m5")}${productCard("M6", "m6")}${productCard("M6", "m6")}${productCard("M9 Pro", "m9-pro")}</div></section>
      <section class="device-catalog-section"><h2>${T("健身球", "Exercise Ball")}</h2><div class="device-catalog-grid">${productCard("MeggO", "meggo")}</div></section>
      <section class="device-catalog-section"><h2>${T("冰淇淋机", "Ice Cream Maker")}</h2><div class="device-catalog-grid"><button type="button" class="device-catalog-card" data-route="add-icecream" aria-label="${T("了解冰淇淋机 IM01", "Explore ice cream maker IM01")}"><div class="device-catalog-machine">${machineArt()}</div><span>IM01</span></button></div></section>`,
  });
}

function renderAddIcecream() {
  return mobilePage({
    titleZh: "添加设备", titleEn: "Add device", back: "add-device", pageClass: "im01-add-page", showFreezeShelf: state.deviceAdded,
    body: `${pageIntro("选择你的设备", "Choose your device", "冰淇淋机 IM01", "Ice cream maker IM01", "添加后即可查食谱、记录制作和管理杯子。", "Add it to find recipes, log batches, and manage cups.")}
      <div class="device-visual-card">${machineArt()}</div>
      <section class="section-block im01-feature-intro">
        ${sectionHeading("添加后，开启你的冰淇淋日常", "Your ice cream, your way")}
        <div class="im01-feature-list">
          <article class="card im01-feature-card">
            <div class="im01-feature-art im01-recipe-collage" aria-hidden="true">
              <img src="../../assets/recipes/strawberry-yogurt-ice-cream.jpg" alt="" />
              <img src="../../assets/recipes/mango-coconut-sorbet.jpg" alt="" />
            </div>
            <div class="im01-feature-copy"><h3>${T("今天，想吃哪一款？", "What’s your flavor today?")}</h3><p>${T("发现喜欢的食谱，食材用量随份量自动换算。", "Find a recipe you love, with ingredients scaled to your batch.")}</p></div>
          </article>
          <article class="card im01-feature-card">
            <div class="im01-feature-art im01-step-art" aria-hidden="true">
              <img src="../../assets/recipes/blueberry-greek-yogurt-ice-cream.jpg" alt="" />
              <span><b>1</b><i></i><b>2</b><i></i><b>3</b></span>
            </div>
            <div class="im01-feature-copy"><h3>${T("一步步，做出好滋味", "A little guidance, a lovely treat")}</h3><p>${T("备料、冷冻、上机操作，每一步都有指引。", "Follow the guide from prep and freezing to using your machine.")}</p></div>
          </article>
          <article class="card im01-feature-card">
            <div class="im01-feature-art im01-cup-art" aria-hidden="true">
              <span class="im01-mini-cup"></span><span class="im01-mini-cup"></span><span class="im01-mini-cup"></span>
              <span class="im01-mini-history"><i></i><i></i><i></i></span>
            </div>
            <div class="im01-feature-copy"><h3>${T("每一杯，都有迹可循", "A story behind every cup")}</h3><p>${T("查看杯子当前任务，留住每一次制作记录。", "Keep track of each cup and revisit the batches you’ve made.")}</p></div>
          </article>
        </div>
      </section>
      <div class="alert info section-block"><strong>${T("无需配网或蓝牙连接", "No Wi-Fi or Bluetooth pairing")}</strong>${T("添加后即可使用食谱与记录功能，机器操作请在机身面板完成。", "Use recipes and logs after adding. Operate the machine using its control panel.")}</div>
      <div class="sticky-actions">${state.deviceAdded ? button("添加完成", "Added", "devices", "primary", true) : button("添加到我的设备", "Add to my devices", "", "primary", true, 'data-action="add-device"')}</div>`,
  });
}

function cupMemberLabel(runtime) {
  return runtime.member === "家庭分享" ? T("家庭分享", "Family") : runtime.member;
}

function machineArt() {
  return `
    <div class="machine-art" aria-label="${T("冰淇淋机产品示意", "Ice cream maker illustration")}">
      <span class="machine-body"></span>
      <span class="machine-top"></span>
      <span class="machine-screen"></span>
      <span class="machine-cup"></span>
      <span class="machine-model-label">IM01</span>
    </div>`;
}

function sourceNote(kind = "estimated") {
  return `<div class="source-note">${kind === "recorded" ? T("你记录的状态", "Status recorded by you") : T("根据入冻时间预计", "Estimated from freezer time")}</div>`;
}

function statusPill(zh, en, tone = "success") {
  return `<span class="status-pill ${tone}">${T(zh, en)}</span>`;
}

function cupStatusPill(id) {
  const { zh, en, tone } = cupStatus(id);
  return `<span class="status-pill cup-status-pill ${tone}">${T(zh, en)}</span>`;
}

function contextualBack(fallback) {
  return navigationTrail.at(-1)?.route || fallback;
}

function button(zh, en, target, variant = "primary", full = false, attrs = "") {
  return `<button type="button" class="button ${variant}${full ? " full" : ""}" ${target ? `data-route="${target}"` : ""} ${attrs}>${T(zh, en)}</button>`;
}

function freezingTasks() {
  const batches = Object.values(state.batches)
    .filter((batch) => Number.isFinite(batch.freezeEndsAt));
  const manualTasks = Object.keys(CUP_DEFINITIONS)
    .filter((id) => hasManualFreeze(id) && manualTimerRunning(id))
    .map((id) => ({
      manualCupId: id, cupIds: [id], freezeEndsAt: getManualTimer(id).endsAt,
      recipeZh: getManualTimer(id).name||"冷冻计时", recipeEn:getManualTimer(id).name||"Manual timer",
    }));
  return [...batches,...manualTasks,...preview.manual.filter(r=>r.freezeEndsAt>Date.now())].sort((a, b) => a.freezeEndsAt - b.freezeEndsAt);
}

function batchDisplayName(batch) {
  return T(batch.recipeZh, batch.recipeEn) || T("冰淇淋", "Ice cream");
}

function batchCupLabel(batch) {
  return recordCupIds(batch).filter((id) => CUP_DEFINITIONS[id]).map((id) => getCupProfile(id).name).join(T("、", ", "))
    || T("未关联杯子", "No cups linked");
}

function freezeTaskRoute(batch) {
  if(batch.manual)return `data-running="${batch.id}"`;
  if (batch.manualCupId) return `data-route="cup-timer" data-timer-cup="${escapeHtml(batch.manualCupId)}"`;
  return `data-route="freeze-countdown" data-batch-id="${escapeHtml(batch.id)}"`;
}

function freezeClock(batch, tag = "strong") {
  if (batch.manualCupId) return `<${tag} class="im01-freeze-clock" data-manual-timer="${escapeHtml(batch.manualCupId)}">${formatCupFreezeRemaining(batch)}</${tag}>`;
  return `<${tag} class="im01-freeze-clock" data-batch-freeze-countdown="${escapeHtml(batch.id)}">${formatCupFreezeRemaining(batch)}</${tag}>`;
}

function deviceCurrentBatchPreview() {
  const tasks = freezingTasks();
  const preparing = Object.values(state.cupRuntime).filter((runtime) => runtime.status === "preparing");
  if (!tasks.length && !preparing.length) return "";

  const next = tasks[0];
  const finishTime = next ? new Date(next.freezeEndsAt) : null;
  const multiple = tasks.length > 1;
  return `<div class="im01-device-batches">
    ${next ? `<div class="im01-device-freeze">
      <div>
        <strong>${multiple ? T("下一批预计冷冻完成", "Next freeze end") : T("预计冷冻完成", "Expected freeze end")}</strong>
        ${multiple ? `<strong>${T(`共 ${tasks.length} 批`, `${tasks.length} batches`)} <span aria-hidden="true">›</span></strong>` : ""}
      </div>
      <div>
        <span class="im01-freeze-recipe">${escapeHtml(batchDisplayName(next))}</span>
        <time class="im01-freeze-end" datetime="${finishTime.toISOString()}">${formatCompactTime(finishTime)}</time>
      </div>
    </div>` : ""}
    ${preparing.map((batch) => `<div class="im01-device-batch"><strong>${escapeHtml(batchDisplayName(batch))}</strong><span>${T("备料中", "Preparing")}</span></div>`).join("")}
  </div>`;
}

function freezeProgressButton(batch) {
  const cups = state.route === "icecream" && recordCupIds(batch).length ? batchCupLabel(batch) + " · " : "";
  const finishTime = new Date(batch.freezeEndsAt);
  return `<button type="button" class="im01-freeze-next" ${freezeTaskRoute(batch)}>
    <span class="im01-freeze-copy"><small>${T("预计冷冻完成", "Expected freeze end")}</small><span class="im01-freeze-recipe">${escapeHtml(batchDisplayName(batch))}</span></span>
    <time class="im01-freeze-end" datetime="${finishTime.toISOString()}">${formatCompactTime(finishTime)}</time>
  </button>`;
}

function renderFreezeShelf() {
  if(!state.deviceAdded)return "";
  const tasks = freezingTasks().filter((task) => task.freezeEndsAt > Date.now());
  const next = tasks[0];
  const progress = next ? `<div class="im01-freeze-strip">
    ${freezeProgressButton(next)}
    ${tasks.length > 1 && state.route !== "freeze-tasks" ? `<button type="button" class="im01-freeze-all" data-route="freeze-tasks">${T("全部", "All")} ${tasks.length} <span aria-hidden="true">›</span></button>` : ""}
  </div>` : "";
  return state.route === "icecream" ? progress : progress + renderFreezeNotice();
}

function renderFreezeNotice() {
  const notice = freezeCompletionNotices[0];
  return notice ? `<div class="im01-freeze-notice">
    <button type="button" class="im01-freeze-next" ${freezeTaskRoute(notice)}>
      <span class="im01-freeze-copy"><small role="status">${T("冷冻时间已到", "Freeze timer ended")}</small><strong>${escapeHtml(batchDisplayName(notice))}</strong></span>
      <span class="im01-freeze-all">${T("上机指引", "Machine guide")} <span aria-hidden="true">›</span></span>
    </button>
    <button type="button" class="im01-notice-close" data-action="dismiss-freeze-notice" aria-label="${T("收起本次提示", "Dismiss this notice")}">×</button>
  </div>` : "";
}

function updateFreezeShelf() {
  const shelf = app.querySelector("[data-freeze-shelf]");
  if (shelf) shelf.innerHTML = renderFreezeShelf();
  const deviceNotice = app.querySelector("[data-device-freeze-notice]");
  if (deviceNotice) deviceNotice.innerHTML = renderFreezeNotice();
}

function im01QuickActions(){
 return split?'<nav class="im01-quick-actions dual"><button data-action="new-batch"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>按食谱制作</button><button data-newtimer><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v4m6 2 2-2m-8 4v4l3 2"/></svg>直接冷冻计时</button></nav>':'<nav class="im01-quick-actions"><button class="im01-quick-new" data-choose><span>＋</span>制作冰淇淋</button></nav>'
}
document.addEventListener('click',e=>{
 const target=e.target
 if(target.closest('[data-choose]')){
  e.stopPropagation()
  const layer=document.createElement('div')
  layer.className='ab-layer choice'
  layer.innerHTML=`<section class="ab-sheet" role="dialog" aria-label="制作冰淇淋">
  <header>制作冰淇淋<button aria-label="关闭" data-close>×</button></header>
  <button data-action="new-batch"><b>按食谱制作</b><small>先选择食材，再从匹配的食谱中挑选一款</small></button>
  <button data-newtimer><b>开始冷冻</b><small>已备好食材，填写冰淇淋名称后开始 24 小时计时</small></button>
  </section>`
  app.querySelector('.mobile-page').append(layer)
  layer.querySelector('[data-close]').focus()
 }else if(target.matches('.choice')||target.closest('[data-close]'))target.closest('.choice')?.remove()
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')app.querySelector('.choice')?.remove()})
function sectionHeading(zh, en, actionZh = "", actionEn = "", target = "") {
  return `<div class="section-heading"><h3>${T(zh, en)}</h3>${actionZh ? `<button type="button" ${target ? `data-route="${target}"` : ""}>${T(actionZh, actionEn)}</button>` : ""}</div>`;
}

function pageIntro(eyebrowZh, eyebrowEn, titleZh, titleEn, descZh, descEn) {
  return `<div class="page-intro"><p class="eyebrow">${T(eyebrowZh, eyebrowEn)}</p><h2>${T(titleZh, titleEn)}</h2><p>${T(descZh, descEn)}</p></div>`;
}

function mobilePage({ titleZh, titleEn, captionZh = "", captionEn = "", back = "", activeTab = "", showIm01QuickActions = false, body = "", footerActions = "", footerClass = "", right = "", hideHeader = false, pageClass = "", showFreezeShelf = true }) {
  return `
    <section class="mobile-page${showIm01QuickActions ? " has-im01-quick-actions" : activeTab ? " has-tabbar" : ""}${pageClass ? ` ${pageClass}` : ""}">
      ${hideHeader ? "" : `<header class="mobile-header">
        ${back ? `<button class="icon-button" type="button" data-action="navigate-back" data-fallback="${back}" aria-label="${T("返回", "Back")}">‹</button>` : `<span></span>`}
        <h1>${T(titleZh, titleEn)}${captionZh ? `<span class="header-caption">${T(captionZh, captionEn)}</span>` : ""}</h1>
        ${right || "<span></span>"}
      </header>`}
      ${!showFreezeShelf || state.route === "page-map" ? "" : `<div class="im01-freeze-shelf" data-freeze-shelf>${renderFreezeShelf()}</div>`}
      <div class="mobile-scroll">${body}</div>
      ${footerActions ? `<div class="mobile-footer${footerClass ? ` ${footerClass}` : ""}">${footerActions}</div>` : ""}
      ${showIm01QuickActions ? im01QuickActions() : activeTab ? tabbar(activeTab, pageClass === "devices-empty-page") : ""}
    </section>`;
}

function tabbar(active, figmaEmpty = false) {
  const emptyIcons = {
    home: '<path d="m3 10 9-8 9 8v11h-7v-6h-4v6H3z" fill="currentColor"/>',
    devices: '<path d="m12 2 9 5v10l-9 5-9-5V7z" fill="currentColor"/><path d="m7 8 5 3 5-3m-5 3v6" stroke="#fff" stroke-width="1.4" fill="none"/>',
    community: '<circle cx="12" cy="12" r="8" fill="currentColor"/><ellipse cx="12" cy="12" rx="13" ry="4" transform="rotate(-40 12 12)" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="21" cy="3" r="1.5" fill="currentColor"/>',
    mine: '<circle cx="12" cy="6" r="5" fill="currentColor"/><path d="M3 22v-4a9 7 0 0 1 18 0v4z" fill="currentColor"/>',
  };
  const items = [
    ["home", "首页", "Home"],
    ["devices", "设备", "Devices"],
    ["community", "社区", "Community"],
    ["mine", "我的", "Me"],
  ];
  return `<nav class="tabbar" aria-label="${T("一级导航", "Primary navigation")}">${items
    .map(
      ([id, zh, en]) => `<button type="button" class="${active === id ? "is-active" : ""}" data-route="${id}"><span class="tabbar-icon ${id}" aria-hidden="true">${figmaEmpty ? `<svg viewBox="0 0 24 24">${emptyIcons[id]}</svg>` : ""}</span><span>${T(zh, figmaEmpty && id === "devices" ? "Device" : en)}</span></button>`,
    )
    .join("")}</nav>`;
}

function taskCard({ titleZh, titleEn, descZh, descEn, statusZh, statusEn, tone, timeZh, timeEn, cup = "CUP 1", cupId = "cup-1", target = "task-detail", source = "estimated" }) {
  return `<article class="card task-card" data-route-card="${target}" data-cup="${cupId}" tabindex="0">
    <div class="task-top"><div><h3>${T(titleZh, titleEn)}</h3><p>${T(descZh, descEn)}</p></div>${statusPill(statusZh, statusEn, tone)}</div>
    <div class="task-meta">
      <div class="meta-item"><span>${T("杯子", "Cup")}</span><strong>${escapeHtml(cup)}</strong></div>
      <div class="meta-item"><span>${T("下一时间点", "Next time")}</span><strong>${T(timeZh, timeEn)}</strong></div>
    </div>
    ${sourceNote(source)}
  </article>`;
}

function manageCupRow(id) {
  const cup = getCupProfile(id);
  const timer = manualTimerRunning(id) && getManualTimer(id);
  return `<button type="button" class="manage-cup-main" style="--cup-color:${cup.color}" data-route="cup-detail" data-cup="${escapeHtml(id)}">
    <span class="manage-cup-swatch" aria-hidden="true"></span>
    <span class="manage-cup-copy">
      <strong>${escapeHtml(cup.name)}</strong>
      <small>${T(cup.colorLabelZh, cup.colorLabelEn)}</small>
      ${timer ? `<small>${T("冷冻计时", "Manual timer")} · <span data-manual-timer="${escapeHtml(id)}">${manualTimerDisplay(timer)}</span></small>` : ""}
    </span>
    ${cupStatusPill(id)}
    <span class="chevron" aria-hidden="true">›</span>
  </button>`;
}

function recipePhoto(recipe) {
  const photos = [
    "strawberry-yogurt-ice-cream.jpg",
    "blueberry-greek-yogurt-ice-cream.jpg",
    "mango-coconut-sorbet.jpg",
    "avocado-banana-ice-cream.jpg",
    "banana-cocoa-oat-ice-cream.jpg",
    "vanilla-milk-ice-cream.jpg",
  ];
  return photos[recipe.index] ? `../../assets/recipes/${photos[recipe.index]}` : "";
}

function recipePrimaryTag(recipe) {
  const labels = {
    "low-sugar": ["低添加糖", "Low added sugar"],
    "high-protein": ["高蛋白", "High protein"],
    vegan: ["植物基", "Plant based"],
    family: ["家庭分享", "Family sharing"],
  };
  return labels[recipe.tags[0]] || [recipe.program, recipe.program];
}

function recipeCard({ flavor = "berry", titleZh, titleEn, metaZh, metaEn, target = "recipe-detail", recipeIndex }) {
  const index = recipeIndex ?? Math.max(0, BATCH_RECIPE_SUGGESTIONS.findIndex((recipe) => recipe.zh.includes(titleZh)));
  const recipe = getRecipe(index);
  const photo = recipePhoto(recipe);
  const [tagZh, tagEn] = recipePrimaryTag(recipe);
  return `<article class="card recipe-card" data-route-card="${target}" data-recipe-index="${index}" tabindex="0">
    ${photo ? `<img class="recipe-card-image" src="${photo}" alt="${escapeHtml(T(titleZh, titleEn))}" />` : `<div class="recipe-art ${flavor}" role="img" aria-label="${escapeHtml(T(titleZh, titleEn))}"></div>`}
    <div class="recipe-card-copy"><h3>${T(titleZh, titleEn)}</h3><p>${T(metaZh, metaEn)}</p><div class="recipe-meta"><span class="mini-badge">${T(tagZh, tagEn)}</span></div></div>
  </article>`;
}

function listRow(titleZh, titleEn, descZh, descEn, target = "", trailing = "›", attrs = "", leading = "") {
  const trailingClass = trailing === "›" ? "chevron" : "list-row-trailing-text";
  return `<div class="list-row${leading ? " has-thumbnail" : ""}" ${target ? `data-route-card="${target}" tabindex="0"` : ""} ${attrs}>${leading}<div class="list-row-copy"><h3>${escapeHtml(T(titleZh, titleEn))}</h3>${descZh ? `<p>${escapeHtml(T(descZh, descEn))}</p>` : ""}</div><span class="${trailingClass}">${trailing}</span></div>`;
}

function stepper(current, total = 4, flowNavigation = false) {
  const stepNames = total === 2
    ? [["选食谱", "Choose recipe"], ["分量与备料", "Portion & prep"]]
    : null;
  return `<div class="stepper${stepNames ? " stepper--labeled" : ""}" aria-label="${T("制作步骤", "Making steps")}">${Array.from({ length: total }, (_, index) => {
    const number = index + 1;
    const classes = `stepper-item ${number < current ? "is-complete" : number === current ? "is-active" : ""}`;
    const name = stepNames ? T(...stepNames[index]) : "";
    const label = name ? `<span class="stepper-number" aria-hidden="true">${number}</span><span>${name}</span>` : number;
    const stepTitle = name ? T(`第 ${number} 步，${name}`, `Step ${number}, ${name}`) : T(`查看第 ${number} 步`, `View step ${number}`);
    const accessible = `aria-label="${stepTitle}" ${number === current ? 'aria-current="step"' : ""}`;
    const canNavigate = flowNavigation && (number <= current + 1);
    const item = flowNavigation
      ? `<button type="button" class="${classes}" data-value="${number}" ${canNavigate ? 'data-action="flow-step"' : `disabled title="${T("请先完成前一步", "Complete the previous step first")}"`} ${accessible}>${label}</button>`
      : `<span class="${classes}" ${number === current ? 'aria-current="step"' : ""}>${label}</span>`;
    return `${index ? `<span class="stepper-line ${number <= current ? "is-complete" : ""}" aria-hidden="true"></span>` : ""}${item}`;
  }).join("")}</div>`;
}

function choiceCard({ id, selected, avatar = "", titleZh, titleEn, descZh, descEn, mode = "radio", action = "select-choice" }) {
  return `<article class="card choice-card ${selected ? "is-selected" : ""}" data-action="${action}" data-value="${id}" tabindex="0">
    ${avatar ? `<span class="member-avatar">${avatar}</span>` : `<span class="${mode === "check" ? "check-indicator" : "radio-indicator"}"></span>`}
    <div><h3>${T(titleZh, titleEn)}</h3><p>${T(descZh, descEn)}</p></div>
    ${selected ? statusPill("已选择", "Selected", "success") : ""}
  </article>`;
}

function summaryRows(rows) {
  return `<div class="card card-pad">${rows.map(([a, b, c, d]) => listRow(a, b, "", "", "", T(c, d))).join("")}</div>`;
}

function renderHome() {
  return mobilePage({
    titleZh: "首页",
    titleEn: "Home",
    activeTab: "home",
    hideHeader: true,
    body: `
      <div class="figma-home-layout">
        <img class="figma-home-bg" src="../../assets/figma/homeBg.png" alt="" aria-hidden="true" />
        <div class="figma-home-toolbar">
          <button class="figma-home-icon-button" type="button" aria-label="${T("日历", "Calendar")}" data-action="show-toast" data-message-zh="日历已打开" data-message-en="Calendar opened"><span class="figma-calendar-icon"></span></button>
          <button class="figma-home-account" type="button" data-route="mine"><img src="../../assets/figma/avatar.png" alt="" /><strong>${T("Clare 和 Bonnie", "Clare and Bonnie")}</strong><span>⌄</span></button>
          <button class="figma-home-icon-button" type="button" aria-label="${T("通知", "Notifications")}" data-action="show-toast" data-message-zh="暂无新通知" data-message-en="No new notifications"><span class="figma-bell-icon"></span></button>
        </div>
        <div class="figma-home-hero">
          <div class="figma-home-date"><span>‹</span><strong>${T("9 月 10 日 - 9 月 16 日", "Sep 10 - Sep 16")}</strong><span>›</span></div>
          <h2>${T("产后第 1 周", "Postpartum\n1 Week")}</h2>
        </div>
        <article class="figma-home-tip-card">
          <div class="figma-home-tabs"><span class="figma-mom-token">♥</span><button class="is-active">${T("妈妈", "MOM")}</button><button>${T("宝宝", "BABY")}</button><button>${T("泌乳", "LACTATION")}</button></div>
          <div class="figma-home-tips">
            <p>· ${T("留意宝宝皮肤黄疸，按需喂养很重要。", "Pay attention to baby's skin jaundice, and on-demand feeding is key.")}</p>
            <p>· ${T("科学调养身体，在恢复中也照顾好自己。", "Nurture your body with science-backed care, for a healthy recovery and a happier you.")}</p>
            <small>${T("算法估算，仅供参考", "Algorithm estimation, for reference only")}</small>
          </div>
        </article>
        <article class="figma-daily-card">
          <div class="figma-section-title"><h3>${T("每日记录", "Daily Log")}</h3><span>›</span></div>
          <div class="figma-daily-scroll">
            <button class="figma-daily-item pumping"><span>◉</span><strong>${T("吸奶", "Pumping")}</strong><small>1h 30m ${T("前", "ago")}</small></button>
            <button class="figma-daily-item feeding"><span>◇</span><strong>${T("喂养", "Feeding")}</strong><small>1h 30m ${T("前", "ago")}</small></button>
            <button class="figma-daily-item sleep"><span>☾</span><strong>${T("睡眠", "Sleep")}</strong><small>2h 48m ${T("前", "ago")}</small></button>
            <button class="figma-daily-item diaper"><span>＋</span><strong>${T("换尿布", "Diaper")}</strong><small>3h ${T("前", "ago")}</small></button>
          </div>
        </article>
      </div>`,
  });
}

// Figma 1094:27064. Product photography is the only raster content.
const DEVICE_PRODUCTS = {
  monitor: { model: "Smart Baby Monitor BM08", zh: "智能婴儿监护器 BM08", en: "Smart Baby Monitor BM08", copyZh: "日夜守护，安心看见宝宝。", copyEn: "See every moment. Even in the dark.", photo: "device-empty/monitor.jpg", tone: "monitor" },
  warmer: { model: "Portable Milk Warmer T31", zh: "便携温奶器 T31", en: "Portable Milk Warmer T31", copyZh: "随时随地，温暖随行。", copyEn: "Warm feeding, always on the go.", photo: "device-empty/warmer.jpg", tone: "warmer" },
  massager: { model: "W1 Comfort Pro", zh: "W1 Comfort Pro 按摩器", en: "W1 Comfort Pro", copyZh: "温暖按摩，舒适相伴。", copyEn: "Warm-massage comfort for a natural flow.", photo: "device-empty/massager.jpg", tone: "massager" },
  q1: { model: "Q1", zh: "吸奶器 Q1", en: "Breast Pump Q1", photo: "device-catalog/q1.png" },
  m5: { model: "M5", zh: "吸奶器 M5", en: "Breast Pump M5", photo: "device-catalog/m5.png" },
  m6: { model: "M6", zh: "吸奶器 M6", en: "Breast Pump M6", photo: "device-catalog/m6.png" },
  "m9-pro": { model: "M9 Pro", zh: "吸奶器 M9 Pro", en: "Breast Pump M9 Pro", photo: "device-catalog/m9-pro.png" },
  meggo: { model: "MeggO", zh: "健身球 MeggO", en: "Exercise Ball MeggO", photo: "device-catalog/meggo.png" },
};
let exploredDevice = "monitor";

function renderDeviceProduct() {
  const product = DEVICE_PRODUCTS[exploredDevice] || DEVICE_PRODUCTS.monitor;
  return mobilePage({ titleZh: "了解设备", titleEn: "Explore device", back: "add-device", pageClass: "device-product-page",
    body: `<div class="product-detail-photo"><img src="../../assets/figma/${product.photo}" alt="${escapeHtml(T(product.zh, product.en))}" /></div>
      <div class="page-intro"><h2>${T(product.zh, product.en)}</h2>${product.copyZh ? `<p>${T(product.copyZh, product.copyEn)}</p>` : ""}</div>
      <p class="readable-copy">${T("请根据机身型号选择设备，并按产品说明使用。", "Choose the model shown on your device and follow its product instructions.")}</p>
      <div class="sticky-actions">${button("选择其他设备", "Choose another device", "add-device", "primary", true)}</div>` });
}

function renderDevicesEmpty() {
  const promo = (id) => {
    const product = DEVICE_PRODUCTS[id];
    return `<button type="button" class="device-promo-card ${product.tone}" data-action="explore-device" data-value="${id}" aria-label="${T("了解", "Explore")} ${escapeHtml(T(product.zh, product.en))}"><img src="../../assets/figma/${product.photo}" alt="" draggable="false" /><span class="device-promo-copy"><span>${product.model}</span><strong>${T(product.copyZh, product.copyEn)}</strong></span></button>`;
  };
  return mobilePage({ titleZh: "设备", titleEn: "Devices", activeTab: "devices", hideHeader: true, pageClass: "devices-empty-page", showFreezeShelf: false,
    body: `<div class="device-empty-system" aria-hidden="true"><span>9:41</span><svg viewBox="0 0 77 15" fill="currentColor"><rect x="0" y="10" width="3" height="4" rx=".8"/><rect x="5" y="7" width="3" height="7" rx=".8"/><rect x="10" y="4" width="3" height="10" rx=".8"/><rect x="15" y="1" width="3" height="13" rx=".8"/><path d="M24 5a13 13 0 0 1 17 0l-2 2a10 10 0 0 0-13 0zm4 4a7 7 0 0 1 9 0l-2 2a4 4 0 0 0-5 0zm3 3a2 2 0 0 1 3 0l-1.5 2z"/><rect x="51" y="2" width="23" height="11" rx="3" fill="none" stroke="currentColor" stroke-width=".7"/><rect x="53" y="4" width="19" height="7" rx="1.5"/><path d="M75 5v5c3 0 3-5 0-5"/></svg></div><div class="device-empty-content"><div class="device-empty-intro">
      <svg class="device-empty-icon" viewBox="0 0 36 40" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11h5a4 4 0 0 1 4 4l-3 19a4 4 0 0 1-4 3h-8a4 4 0 0 1-4-4l3-16"/><path d="M15 1C9 2 4 7 3 13M16 6c-4 1-7 4-8 8M17 11c-2 0-3 2-4 4M16 32h3"/></g></svg>
      <h1>${T("连接所需设备<br />贴心陪伴每一刻", "Connect everything<br />what mom’s need")}</h1>
      <button type="button" class="device-empty-add" data-route="add-device">${T("添加设备", "Add Device")}</button>
      </div><div class="device-promo-track" role="region" tabindex="0" aria-label="${T("产品推荐，左右滑动查看更多", "Recommended products. Scroll left or right to explore")}">${promo("warmer")}${promo("monitor")}${promo("massager")}</div></div>` });
}

function renderDevices() {
  if (!state.deviceAdded) return renderDevicesEmpty();
  return mobilePage({
    titleZh: "设备",
    titleEn: "Devices",
    activeTab: "devices",
    hideHeader: true,
    showFreezeShelf: false,
    body: `
      <div class="figma-device-layout">
        <div class="figma-device-topnav">
          <h2>${T("我的设备", "My Device")}</h2>
          <button class="figma-device-add" type="button" aria-label="${T("添加设备", "Add device")}" data-route="add-device">+</button>
        </div>
        <article class="figma-device-card" data-route-card="icecream" tabindex="0">
          <div class="figma-device-card-head">
            <div class="figma-device-thumb">${machineArt()}</div>
            <div class="figma-device-name">
              <h3>${T("冰淇淋机 IM01", "Ice Cream Maker IM01")}</h3>
            </div>
            <span class="figma-device-chevron">›</span>
          </div>
          ${deviceCurrentBatchPreview()}
        </article>
        <div class="im01-freeze-shelf figma-device-freeze-notice" data-device-freeze-notice>${renderFreezeNotice()}</div>
      </div>`,
  });
}

function renderCommunity() {
  return mobilePage({
    titleZh: "社区",
    titleEn: "Community",
    activeTab: "community",
    hideHeader: true,
    body: `
      <div class="figma-community-layout">
        <div class="figma-community-header">
          <div class="figma-community-tabs"><button class="is-active">${T("为你推荐", "For You")}</button><button>${T("Momcozy 精选", "Momcozy Reads")}</button></div>
          <button class="figma-community-notice" type="button" aria-label="${T("通知", "Notifications")}" data-action="show-toast" data-message-zh="你有 2 条社区通知" data-message-en="You have 2 community notifications"><span class="figma-bell-icon"></span><i>2</i></button>
          <button class="figma-community-avatar" type="button" data-route="mine"><img src="../../assets/figma/avatar.png" alt="" /><i>2</i></button>
        </div>
        <img class="figma-community-banner" src="../../assets/figma/communityBanner.png" alt="${T("母亲节社区专题", "Mother's Day community campaign")}" />
        <section class="figma-community-section">
          <div class="figma-section-title"><h3>${T("热门话题", "Trending Topics")}</h3><span>›</span></div>
          <div class="figma-topic-row"><button># ChooseYouToo <b>NEW</b></button><button># MoreThanIKnow</button><button># ${T("增加母乳量", "IncreaseBreastmilk")}</button><button># PumpingRoutines</button></div>
        </section>
        <section class="figma-community-section">
          <div class="figma-section-title"><h3>${T("精选内容", "Featured")}</h3><span>›</span></div>
          <div class="figma-featured-scroll">
            <article class="figma-featured-card" data-route-card="comments" tabindex="0">
              <div class="figma-featured-author"><span class="figma-momcozy-mark">m</span><span>Momcozy Daily</span><b>›</b></div>
              <h4>${T("选择你自己，也不止于此 🎬", "Behind Choose You, Too 🎬")}</h4>
              <p>${T("这个母亲节，我们想表达一些不同的内容：不需要成为超级英雄，只需要真实地做自己。", "This Mother's Day, we wanted to say something different. No superhero speeches. Just real.")}</p>
              <div class="figma-featured-meta"><span class="figma-mini-avatars"><img src="../../assets/figma/avatar.png" alt="" /><img src="../../assets/figma/avatar.png" alt="" /><img src="../../assets/figma/avatar.png" alt="" /></span><span>27 min</span><span>1.2k+</span></div>
              <button type="button" data-route="share-result">${T("发布", "Post")}</button>
            </article>
            <article class="figma-featured-card secondary" data-route-card="comments" tabindex="0">
              <div class="figma-featured-author"><img src="../../assets/figma/avatar.png" alt="" /><span>Alexis</span></div>
              <h4>#MoreThanIKnew</h4>
              <p>${T("成为妈妈以后，我发现很多以前不知道的自己。", "Motherhood showed me parts of myself I had never known.")}</p>
              <div class="figma-featured-meta"><span>18 min</span><span>860+</span></div>
            </article>
          </div>
        </section>
        <article class="figma-community-feed" data-route-card="comments" tabindex="0">
          <div><img src="../../assets/figma/avatar.png" alt="" /><span><strong>${T("安安妈妈", "Anan's mom")}</strong><small>${T("今天 16:20", "Today 4:20 PM")}</small></span></div>
          <p>${T("今天的照护节奏终于慢下来，也给自己留了一点时间。", "The care routine finally slowed down today, and I saved a little time for myself.")}</p>
        </article>
      </div>`,
  });
}

function renderMine() {
  return mobilePage({
    titleZh: "我的",
    titleEn: "Me",
    activeTab: "mine",
    hideHeader: true,
    body: `
      <div class="figma-mine-layout">
        <div class="figma-mine-profile">
          <img src="../../assets/figma/avatar.png" alt="" />
          <div><h2>Clara Wang</h2><p>q243840766@gmail.com</p><span>${T("备孕中", "Trying to Conceive")} ›</span></div>
        </div>
        <article class="figma-points-card">
          <div class="figma-points-level"><strong>${T("新手", "BEGINNER")}</strong><span>Lv1</span><i></i><span>Lv2</span></div>
          <div class="figma-points-main"><strong>9,109 <span>★</span></strong><button type="button" data-action="show-toast" data-message-zh="权益页面已打开" data-message-en="My Perks opened">${T("我的权益", "My Perks")}</button></div>
          <p>3 ${T("积分将在本月到期", "will expire this month")}</p>
        </article>
        <div class="figma-mine-actions">
          <button type="button" data-action="show-toast" data-message-zh="积分商城已打开" data-message-en="Points Mall opened"><span>♙</span><strong>${T("积分商城", "Points Mall")}</strong></button>
          <button type="button" data-action="show-toast" data-message-zh="签到成功，获得 CozyCoins" data-message-en="Checked in and earned CozyCoins"><span>✓</span><strong>${T("签到获取 CozyCoins", "Check in to get CozyCoins")}</strong></button>
        </div>
        <div class="figma-mine-menu">
          <button type="button" data-action="show-toast" data-message-zh="个人资料已打开" data-message-en="My Profile opened"><span>♙</span><strong>${T("我的资料", "My Profile")}</strong><i></i><b>›</b></button>
          <button type="button" data-action="show-toast" data-message-zh="宝宝档案已打开" data-message-en="My Baby opened"><span>♧</span><strong>${T("我的宝宝", "My Baby")}</strong><i></i><b>›</b></button>
          <button type="button" data-action="show-toast" data-message-zh="Momcozy 商城已打开" data-message-en="Momcozy Shop opened"><span>▱</span><strong>Momcozy ${T("商城", "Shop")}</strong><b>›</b></button>
          <button type="button" data-action="show-toast" data-message-zh="课程中心已打开" data-message-en="Course Library opened"><span>▣</span><strong>${T("课程中心", "Course Library")}</strong><b>›</b></button>
          <hr />
          <button type="button" data-action="show-toast" data-message-zh="帮助中心已打开" data-message-en="Help Center opened"><span>?</span><strong>${T("帮助中心", "Help Center")}</strong><b>›</b></button>
        </div>
      </div>`,
  });
}

function recordMakingTime(record) {
  return record.freezeEndsAt;
}

function recordDisplayTime(value) {
  const date = new Date(value);
  if (value == null || Number.isNaN(date.getTime())) return T("未记录时间", "Time not recorded");
  const pad = (number) => String(number).padStart(2, "0");
  const day = `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
  if (!/\d{1,2}:\d{2}/.test(value)) return day;
  const clock = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return `${day} ${clock}${/\d{1,2}:\d{2}:\d{2}/.test(value) ? `:${pad(date.getSeconds())}` : ""}`;
}

function recordCupName(record) {
  return record.cupName || T("未关联杯子", "No cups linked");
}

function recordTimeLine(value, labelZh, labelEn) {
  return `<span>${T(`${labelZh}：`, `${labelEn}:`)}</span>${T("", " ")}<time title="${escapeHtml(recordDisplayTime(value))}">${escapeHtml(formatCompactTime(value))}</time>`;
}

function recordThumbnail(record) {
  const index = recordedRecipeIndex(record);
  const recipe = index >= 0 ? getRecipe(index) : null;
  const photo = recipe ? recipePhoto(recipe) : "";
  return photo
    ? `<img class="history-thumbnail" src="${photo}" alt="${escapeHtml(T(record.recipeZh, record.recipeEn))}" />`
    : `<div class="history-thumbnail recipe-art ${recipe?.flavor || ""}" aria-hidden="true"></div>`;
}

function recordedRecipeIndex(record) {
  return record.recipeIndex;
}

function visibleMakingHistory(records = state.records) {
  return records.slice();
}

function preparedRecipeCounts(records = visibleMakingHistory()) {
  const counts = new Map();
  for (const record of records) {
    const key = record.recipeIndex;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

function preparedRecipeIndexes(records) {
  return [...preparedRecipeCounts(records).keys()].filter(Number.isInteger).sort((a, b) => a - b);
}

function recordListCard(record, counts) {
  const count = counts.get(record.recipeIndex) || 0;
  return `<article class="card card-pad record-list-card" data-route-card="record-detail" data-record-id="${record.id}" tabindex="0">
    <div class="list-row has-thumbnail">${recordThumbnail(record)}
      <div class="list-row-copy"><h3>${escapeHtml(T(record.recipeZh, record.recipeEn))}</h3><p class="record-cup-line">${escapeHtml(recordCupName(record))}</p><p class="record-time-line">${recordTimeLine(record.endedAt, "冷冻结束", "Freeze ended")}</p><div class="record-list-result"><span class="mini-badge">${T(`已制作 ${count} 次`, `Made ${count} times`)}</span></div></div>
      <span class="chevron">›</span>
    </div>
  </article>`;
}

function lastFreezeButton(id, last) {
  if (!last) return "";
  const target = last.recordId
    ? `data-route="record-detail" data-record-id="${escapeHtml(last.recordId)}"`
    : `data-last-manual="${escapeHtml(id)}" aria-haspopup="dialog"`;
  return `<button type="button" class="last-freeze" ${target}>
    ${T("上次冷冻结束", "Last freeze ended")}
    <strong>${formatCompactTime(last.endsAt)} <span aria-hidden="true">›</span></strong>
  </button>`;
}

function timerProgress(timer, now = Date.now()) {
  return Math.min(100, Math.max(0, 100 * (now - timer.startedAt) / (timer.endsAt - timer.startedAt)));
}

function showManualSummary(trigger, id = trigger.dataset.lastManual) {
  if (!CUP_DEFINITIONS[id]) return;
  const timer = getManualTimer(id);
  const { name, color, runtime } = getCupProfile(id);
  const last = timer || runtime.lastFreeze;
  if (!last || last.recordId) return;
  const layer = document.createElement("div");
  layer.className = "last-freeze-layer";
  layer.dataset.summaryCup = id;
  layer.dataset.origin = state.route;
  layer.classList.toggle("is-running", Boolean(timer));
  layer.innerHTML = `<section class="manual-summary" role="dialog" aria-modal="true" aria-labelledby="manual-summary-title">
    <header><h2 id="manual-summary-title">${timer ? T("冷冻计时","Manual timer") : T("上次冷冻记录","Last freeze")}</h2>
      <button type="button" class="summary-close" aria-label="${T("关闭","Close")}">×</button></header>
    <div class="summary-cup" style="--cup-color:${color}"><span class="cup-dot"></span><b>${escapeHtml(name)}</b><small>${T("冷冻计时","Manual timer")}</small>
      ${timer ? cupStatusPill(id) : ""}</div>
    ${timer ? `<div class="timer-hero">${T("剩余时间","Time remaining")}
      <strong data-manual-timer="${id}">${manualTimerDisplay(timer)}</strong>
      <div class="timer-track"><i data-elapsed="${id}" style="width:${timerProgress(timer)}%"></i></div>
    </div>` : ""}
    <div class="summary-timeline">
      <div>${T("冷冻开始","Started")}<b>${formatCompactTime(last.startedAt)}</b></div>
      <div>${timer ? T("预计结束","Expected end") : T("冷冻结束","Ended")}<b>${formatCompactTime(last.endsAt)}</b></div>
    </div>
    <div class="summary-duration">${T("计时时长","Duration")}<b>${T("24 小时","24 hours")}</b></div>
    ${timer ? `
      <div class="manual-actions">
        <button type="button" class="button secondary" data-action="clear-manual-timer">${T("取消计时","Cancel timer")}</button>
        <button type="button" class="button secondary" data-action="restart-manual-timer">${T("重新开始","Restart")}</button>
      </div>` : `<p>ⓘ　${T("计时已结束，上机前请确认食材已完全冻实。","Timer ended. Check that the mixture is fully frozen before processing.")}</p>
    ${button("查看通用上机指引","View machine guide","","primary",true,'data-action="open-support-guide" data-value="5"')}`}
  </section>`;
  layer.triggerButton = trigger;
  app.querySelector(".mobile-page").inert = true;
  app.append(layer);
  layer.querySelector("button").focus({preventScroll:true});
}

function closeManualSummary(layer) {
  layer.remove();
  app.querySelector(".mobile-page").inert = false;
  layer.triggerButton?.focus({preventScroll:true});
}

function startManualTask(id) {
  requestTimerPermission();
  const startedAt = Date.now();
  state.cupRuntime[id] = { ...DEFAULT_CUP_RUNTIME };
  state.cupTimers[id] = { startedAt, endsAt: startedAt + FREEZE_MS, durationMinutes: DEFAULT_FREEZE_HOURS * 60 };
}

function confirmManualChange(layer, trigger) {
  const id = layer.dataset.summaryCup;
  const timer = getManualTimer(id);
  const name = cupDisplayName(id);
  const restart = trigger.dataset.action === "restart-manual-timer";
  showConfirmationDialog({
    trigger,
    title: restart ? T("重新开始计时？", "Restart timer?") : T(`取消 ${name} 的计时？`, `Cancel timer for ${name}?`),
    description: restart
      ? T(`${name} 将从现在起重新计时 24 小时，原结束时间将更新。`, `${name} will start a new 24-hour countdown now.`)
      : T("本次计时和到时提醒将停止。杯子恢复空闲，不会生成记录。","The timer and reminder will stop. The cup will be available. No record will be saved."),
    dismissLabel: ["继续计时", "Keep timer"],
    confirmLabel: restart ? ["重新开始","Restart"] : ["确认取消","Cancel timer"],
    variant: restart ? "primary" : "danger",
    onConfirm: () => {
      if (timer !== getManualTimer(id) || !manualTimerRunning(id)) return refreshManualTimers();
      const top = app.querySelector(".mobile-scroll")?.scrollTop || 0;
      const left = app.querySelector("#overview-cups")?.scrollLeft || 0;
      if (restart) {startManualTask(id); Object.assign(state.cupTimers[id],{name:timer.name,cupName:timer.cupName});}
      else {
        closeManualSummary(layer);
        delete state.cupTimers[id];
      }
      saveState();
      render();
      app.querySelector(".mobile-scroll")?.scrollTo(0, top);
      app.querySelector("#overview-cups")?.scrollTo(left, 0);
    }
  });
}

function overviewCupCard(id) {
  const { name, color, runtime } = getCupProfile(id);
  const recipe = hasManualFreeze(id) ? T("冷冻计时", "Manual timer") : runtime.status !== "available" ? T(runtime.recipeZh, runtime.recipeEn) : "";
  const [actionZh, actionEn] = cupAction(id);
  return `<article class="card cup-card" style="--cup-color:${color}" data-route-card="${cupTarget(id)}" data-cup="${id}" tabindex="0">
    <div class="cup-card-header"><span class="cup-dot" aria-hidden="true"></span><h3>${escapeHtml(name)}</h3>${recipe ? `<p class="cup-recipe-name">${escapeHtml(recipe)}</p>` : ""}</div>
    <div class="cup-status-row">${cupStatusPill(id)}</div>
    ${runtime.status === "freezing" ? `<div class="cup-countdown"><span>${T("冷冻倒计时", "Freeze countdown")}</span><strong data-cup-freeze-countdown="${id}">${formatCupFreezeRemaining(runtime)}</strong></div>` : ""}
    ${manualTimerRunning(id) ? `<div class="cup-countdown"><span>${T("冷冻倒计时", "Freeze countdown")}</span><strong data-manual-timer="${id}">${manualTimerDisplay(getManualTimer(id))}</strong></div>` : ""}
    ${lastFreezeButton(id, runtime.lastFreeze)}
    <div class="cup-card-action">${T(actionZh, actionEn)} <span aria-hidden="true">›</span></div>
  </article>`;
}

function renderIcecream() {
  const history = visibleMakingHistory();
  const counts = preparedRecipeCounts(history);
  return mobilePage({
    pageClass: "icecream-overview",
    titleZh: "冰淇淋机",
    titleEn: "Ice cream maker",
    back: "devices",
    showIm01QuickActions: true,
    right: `<div class="im01-tools">
      <button type="button" data-route="support" title="${T("设备助手", "Device assistant")}" aria-label="${T("设备助手", "Device assistant")}">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5.5 11.5c0-4.48 0-6.72 1.39-8.11S10.52 2 13.5 2s5.22 0 6.61 1.39S21.5 7.02 21.5 11.5s0 6.72-1.39 8.11S16.48 21 13.5 21s-5.22 0-6.61-1.39S5.5 15.98 5.5 11.5Z" transform="translate(0 .5)"/>
          <path d="M7.5 7.5H4a1.5 1.5 0 0 0 0 3h1.5M7.5 14.5H4a1.5 1.5 0 0 0 0 3h1.5M11 6.5h6.5M11 10.5h4"/>
        </svg>
      </button>
      <button type="button" data-route="icecream-mine" title="${T("我的", "Me")}" aria-label="${T("我的", "Me")}">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 7 0 0 1 16 0Z"/></svg>
      </button>
    </div>`,
    body: `
      <section class="section-block im01-recipes">
        ${sectionHeading("推荐食谱", "Recommended recipes", "全部食谱", "All recipes", "recipes")}
        <button type="button" class="recipe-library-search" data-route="recipe-search">
      <span class="recipe-search-icon" aria-hidden="true"></span>
      <span>${T("搜索食谱、食材或口味", "Search recipes, ingredients, or flavors")}</span>
    </button>
        ${recipeResultCards(BATCH_RECIPE_SUGGESTIONS.map((_, index) => getRecipe(index)))}
      </section>
${overview()}`,
  });
}

function renderIcecreamMine() {
  const history = visibleMakingHistory();
  const recordCount = filteredRecords('all').items.length;
  const madeCount = preparedRecipeIndexes(history).length;
  const activeCount = Object.keys(CUP_DEFINITIONS).filter((id) => hasManualFreeze(id) || getCupRuntime(id).status !== "available").length;
  return mobilePage({
    titleZh: "我的",
    titleEn: "Me",
    back: "icecream",
    body: `
      <div class="card card-pad" style="display:flex;align-items:center;gap:12px">
        <span class="notice-token">IM</span><div><h2 style="margin:0;font:var(--type-title-l-emphasis)">${T("我的冰淇淋机", "My ice cream maker")}</h2><p style="margin:4px 0 0;color:var(--muted-foreground);font:var(--type-body-s-regular)">${T(`${Object.keys(CUP_DEFINITIONS).length} 个实体杯 · ${recordCount} 条制作记录`, `${Object.keys(CUP_DEFINITIONS).length} cups · ${recordCount} making records`)}</p></div>
      </div>
      <div class="section-block">${sectionHeading("杯子与制作", "Cups & making")}
        <div class="card card-pad stack compact">
          ${listRow("我的杯子", "My cups", `${Object.keys(CUP_DEFINITIONS).length} 个实体杯 · ${activeCount} 个使用中`, `${Object.keys(CUP_DEFINITIONS).length} cups · ${activeCount} in use`, "cups")}
          ${listRow("制作记录", "Making records", `${recordCount} 条记录`, `${recordCount} records`, "records")}
        </div>
      </div>
      <div class="section-block">${sectionHeading("我的食谱", "My recipes")}
        <div class="card card-pad stack compact">
          ${listRow("我的收藏", "Favorites", `${state.favoriteRecipes.length} 个食谱`, `${state.favoriteRecipes.length} recipes`, "favorites")}
          ${listRow("我做过的", "Recipes I’ve made", `${madeCount} 个食谱`, `${madeCount} recipes`, "prepared-recipes")}
          ${listRow("最近查看", "Recently viewed", `${state.recentRecipes.length} 个食谱`, `${state.recentRecipes.length} recipes`, "recent")}
        </div>
      </div> 
      <button type="button" class="setup-remove" data-remove-im01>${T('删除设备','Delete device')}</button>`,
  });
}

function freezingBatchRows() {
  return freezingTasks().map((batch) => `<button class="current-batch-row im01-freeze-list-row" type="button" ${freezeTaskRoute(batch)}>
    <span class="current-batch-copy"><strong class="task-title"><span>${escapeHtml(batchDisplayName(batch))}</span><em>${T("冷冻中","Freezing")}</em></strong><small>${T("预计冷冻完成","Expected freeze end")} ${formatCompactTime(batch.freezeEndsAt)}</small></span>
    <span class="current-batch-chevron" aria-hidden="true">›</span>
  </button>`).join("");
}

function renderFreezeTasks() {
  const rows = freezingBatchRows();
  return mobilePage({
    titleZh: "冷冻任务", titleEn: "Freezing batches", back: "icecream",
    pageClass: "freeze-tasks-page", showFreezeShelf: false,
    body: rows ? `<div class="stack">${rows}</div>` : `<p class="result-summary">${T("暂无冷冻中的批次", "No batches are freezing")}</p>`,
  });
}

function renderTasks() {
  const batchCount = freezingTasks().length;
  return mobilePage({
    titleZh: "当前制作任务",
    titleEn: "Current tasks",
    back: "icecream",
    body: `
      ${pageIntro("按下一步排序", "Ordered by next action", `${batchCount} 个活动批次`, `${batchCount} active batches`, "时间来自你的记录，不代表机器实时状态。", "Timing comes from your records, not live device status.")}
      <div class="stack">${freezingBatchRows() || `<div class="empty-state card"><h3>${T("暂无活动批次", "No active batches")}</h3><p>${T("空闲杯子可以开始新的制作。", "Use an available cup to start a new batch.")}</p></div>`}</div>
      <div class="alert info section-block"><strong>${T("状态说明", "About task status")}</strong>${T("冷冻时间仅供参考；上机操作在机器本体完成，APP 不读取机器运行状态。", "Freeze time is an estimate. Use the machine controls to process the batch; the app does not read machine status.")}</div>`,
  });
}

function renderTaskDetail() {
  return renderers[cupTarget()]();
}

function renderCups() {
  const cupIds = Object.keys(CUP_DEFINITIONS);
  return mobilePage({
    titleZh: "杯子管理",
    titleEn: "Cup management",
    pageClass: "cups-page",
    back: contextualBack("icecream-mine"),
    right: `<button class="icon-button textual" type="button" data-action="add-cup">${T("添加", "Add")}</button>`,
    body: `
      <div class="im01-cup-toolbar">
        <p class="cup-list-summary">${T(`共 ${cupIds.length} 个杯子`, `${cupIds.length} ${cupIds.length === 1 ? "cup" : "cups"}`)}</p>
        <div class="im01-cup-tools">
          ${button("冷冻计时", "Manual timer", "cup-timer", "secondary")}
          <a class="button secondary" href="https://momcozy.com/search?q=IM01&amp;type=product" rel="noopener noreferrer" target="_blank">${T("购买杯子 ↗","Buy cups ↗")}</a>
        </div>
      </div>
      <div id="im01-cup-list" class="card manage-cup-list">
        ${cupIds.map(manageCupRow).join("") || `<p class="card-pad">${T("暂无杯子，点击右上角添加。","No cups yet. Tap Add above.")}</p>`}
      </div>`,
  });
}

function renderCupDetail() {
  if (!Object.keys(CUP_DEFINITIONS).length) return mobilePage({titleZh:"我的杯子",titleEn:"My cups",back:"icecream",body:`<div class="card empty-state"><p>${T("请先添加一个杯子","Add a cup first")}</p>${button("添加杯子","Add cup","","primary",true,'data-action="add-cup"')}</div>`});
  const cup = getCupProfile(state.cup);
  const counts = preparedRecipeCounts();
  const history = visibleMakingHistory(recordsForCup(state.cup));
  const runtime = cup.runtime;
  const status = cupStatus(state.cup);
  const portion = `${runtime.portion || "--"} mL`;
  const currentTask = hasManualFreeze(state.cup) || runtime.status === "available" ? "" : listRow(
    runtime.recipeZh, runtime.recipeEn, `${status.zh} · ${portion}`, `${status.en} · ${portion}`,
    cupTarget(state.cup), cupStatusPill(state.cup), `data-cup="${state.cup}"`, recordThumbnail(runtime),
  );
  return mobilePage({
    pageClass: "icecream-overview cup-detail-page",
    titleZh: escapeHtml(cup.name),
    titleEn: escapeHtml(cup.name),
    captionZh: cup.colorLabelZh,
    captionEn: cup.colorLabelEn,
    back: "cups",
    body: `
      <article class="card cup-profile-card" style="--cup-color:${cup.color}">
        <span class="manage-cup-swatch"></span>
        <div><p class="eyebrow">${T("杯子资料", "Cup details")}</p><h2>${escapeHtml(cup.name)}</h2><p>${T(cup.colorLabelZh, cup.colorLabelEn)}</p></div>
        ${cupStatusPill(state.cup)}
      </article>
      <div class="metadata-grid cup-history-count"><div class="meta-item"><span>${T("制作记录", "Making records")}</span><strong>${history.length}</strong></div></div>
      ${currentTask ? `<div class="section-block">${sectionHeading("当前任务", "Current task")}<div class="card card-pad">${currentTask}</div></div>` : ""}
      ${getManualTimer(state.cup) ? `<div class="section-block">${button("查看冷冻计时", "View manual timer", "cup-timer", "secondary", true, `data-timer-cup="${escapeHtml(state.cup)}"`)}</div>` : ""}
      <div class="section-block">${sectionHeading("制作历史", "Making history")}
        <div class="stack">${history.map((record) => recordListCard(record, counts)).join("") || `<div class="card card-pad"><p class="result-summary">${T("该杯暂无已保存记录", "No saved records for this cup")}</p></div>`}</div>
      </div>
      <div class="sticky-actions"><div class="button-row">
        ${button("编辑杯子资料", "Edit cup details", "", "secondary", true, `data-action="edit-cup" data-cup-id="${state.cup}"`)}
        ${button("删除杯子", "Delete cup", "", "ghost", true, `data-action="delete-cup" data-cup-id="${state.cup}"`)}
      </div></div>`,
  });
}

let timerDraft={name:'',cup:''}
function cupBusy(id){
 return !CUP_DEFINITIONS[id] || !!getManualTimer(id) || getCupRuntime(id).status!=='available'
}
function defaultTimerName(){
 return T('自制冰淇淋 ','Homemade ')+(preview.count+1)
}
function renderCupTimer(view=null){
 const finished=view?.finishedId
 const linked=view?.cup?getCupProfile(view.cup):null
 const ids=Object.keys(CUP_DEFINITIONS)
 const cards=ids.map(id=>{
  const cup=getCupProfile(id),busy=cupBusy(id),selected=timerDraft.cup===id&&!busy
  const label=busy?T(cupStatus(id).zh,cupStatus(id).en):T(cup.colorLabelZh,cup.colorLabelEn)
  return `<button type="button" class="${selected?'is-selected':''}" data-pick="${escapeHtml(id)}" aria-pressed="${selected}" ${busy?'disabled':''}><span class="cup-selector-dot" style="--cup-color:${cup.color}"></span><strong>${escapeHtml(cup.name)}</strong><small>${escapeHtml(label)}</small></button>`
 }).join('')
 return mobilePage({
  titleZh:view?'冷冻详情':'开始冷冻计时',titleEn:'Manual timer',back:'icecream',pageClass:'cup-timer-page',showFreezeShelf:false,
  footerClass:'flow-actions',footerActions:finished?
   button('查看上机指引','View machine guide','','primary',true,`data-seen="${escapeHtml(finished)}" data-action="open-support-guide" data-value="5"`):view?
   button('取消计时','Cancel timer','','secondary',false,'data-timer-change="cancel"')+
   button('重新开始','Restart','','primary',false,'data-timer-change="restart"'):button('开始','Start','','primary',true,'data-start-timer'),
  body:`<section class="timer-setup">
   <label for="timer-name">${T('冰淇淋名称','Ice cream name')}</label>
   <input id="timer-name" autocomplete="off" maxlength="24" ${view?'readonly':''} value="${escapeHtml(view?view.name:timerDraft.name)}" placeholder="例如：蓝莓酸奶冰淇淋">
  </section>
  ${view?`<section class="section-block">
    ${sectionHeading("关联杯子","Linked cup")}
    ${linked||view.cupName?`<div class="cup-selector timer-cup-selector"><div class="timer-linked">${linked?`<span class="cup-selector-dot" style="--cup-color:${linked.color}"></span>`:''}<strong>${escapeHtml(view.cupName||linked.name)}</strong>${linked?`<small>${escapeHtml(T(linked.colorLabelZh,linked.colorLabelEn))}</small>`:''}</div></div>`:`<div class="timer-unlinked">${T("未关联杯子","No cup linked")}</div>`}
  </section>`:`<section class="section-block">
    <div class="section-heading"><h3>${T('选择杯子','Choose cup')}<span class="optional-label">${T('（选填）',' (optional)')}</span></h3></div>
    ${cards?'<div class="cup-selector timer-cup-selector">'+cards+'</div>':''}
    <p class="timer-hint">${!ids.length?T('暂无杯子，可直接开始计时。','No cups yet. Start without a cup.'):ids.every(cupBusy)?T('杯子均在使用中，可直接开始计时。','All cups are busy. Start without a cup.'):T('不选杯子也可以开始计时。再次点击已选杯子可取消选择。','Start without a cup, or tap a selected cup again to deselect it.')}</p>
  </section>`}
  <section class="card card-pad section-block timer-estimate">
    ${view?`<div class="ingredient-row batch-summary-row"><span>${T('冷冻开始时间','Freeze start')}</span><span>${formatCompactTime(view.start)}</span></div>`:''}
    <div class="ingredient-row batch-summary-row"><span>${T('冷冻时长','Duration')}</span><span>${T('24 小时','24 hours')}</span></div>
    <div class="ingredient-row batch-summary-row"><span>${finished?T('冷冻结束时间','Freeze end'):T('预计冷冻完成','Expected end')}</span><span ${view?'':'data-estimate'}>${formatCompactTime(view?view.end:Date.now()+FREEZE_MS)}</span></div>
  </section>
  <div class="alert info section-block">${finished?T('上机前请确认食材已完全冻实。','Check that the mixture is fully frozen before processing.'):T('计时结束后，可在制作记录中查看上机指引。上机前请确认食材已完全冻实。','Find the guide in your timer history when the timer ends. Check that the mixture is fully frozen before processing.')}</div>`
 })
}
app.addEventListener('input',e=>{if(e.target.id==='timer-name')timerDraft.name=e.target.value})
function beginOptionalTimer(){
 const id=timerDraft.cup
 if(id&&cupBusy(id)){
  timerDraft.cup='';repaint();showToast('该杯不可用，请重新选择或直接开始','Cup unavailable. Choose again or start without a cup.');return
 }
 const name=timerDraft.name.trim()||defaultTimerName()
 if(id){
   startManualTask(id)
   Object.assign(state.cupTimers[id],{name,cupName:getCupProfile(id).name})
   saveState()
 }else{
   preview.manual.unshift(manual('timer'+Date.now(),name,Date.now()+FREEZE_MS))
   pending.add(preview.manual[0].id)
 }
 preview.count++;persist()
 timerDraft={name:'',cup:''}
 if(group==='done'){group='all';sessionStorage.setItem(filterKey,group)}
 navigate('icecream')
 requestAnimationFrame(()=>app.querySelector('.ab-active')?.scrollIntoView({block:'center'}))
}

function linkedTimerKey(id,t){return t.recordKey||'linked-'+id+'-'+t.startedAt}
function runningTimer(key){
 const r=preview.manual.find(x=>x.id===key&&x.freezeEndsAt>Date.now())
 if(r)return {name:r.recipeZh,start:Date.parse(r.frozenAt),end:r.freezeEndsAt,source:r}
 for(const id of Object.keys(CUP_DEFINITIONS)){
  const t=getManualTimer(id)
  if(t&&linkedTimerKey(id,t)===key&&manualTimerRunning(id)){
   return {name:t.name||cupDisplayName(id),cup:id,start:t.startedAt,end:t.endsAt,source:t}
  }
 }
}
function openRunningTimer(key){
 state.recordId=key
 if(state.route==='record-detail')render()
 else navigate('record-detail')
}
function changeRunningTimer(trigger){
 const key=state.recordId,t=runningTimer(key)
 if(!t)return repaint()
 const restart=trigger.dataset.timerChange==='restart'
 showConfirmationDialog({
  trigger,variant:restart?'primary':'danger',
  title:restart?T('重新开始计时？','Restart timer?'):T('取消计时？','Cancel timer?'),
  description:restart?T('将从现在起重新计时 24 小时，原计时进度不保留。','A new 24-hour timer will replace the current one.'):T('计时将停止，不会生成记录。'+(t.cup?'关联杯子将恢复空闲。':''),'The timer will stop without saving a record.'+(t.cup?' The cup will be released.':'')),
  dismissLabel:['继续计时','Keep timer'],confirmLabel:restart?['重新开始','Restart']:['确认取消','Cancel timer'],
  onConfirm(){
   const current=runningTimer(key)
   if(!current||current.source!==t.source||current.start!==t.start){refreshManualTimers();repaint();return}
   if(t.cup){
    if(restart){
     const now=Date.now()
     Object.assign(t.source,{recordKey:key,startedAt:now,endsAt:now+FREEZE_MS})
    }else delete state.cupTimers[t.cup]
    saveState()
   }else{
    if(restart)Object.assign(t.source,manual(key,t.name,Date.now()+FREEZE_MS))
    else {pending.delete(key);preview.manual=preview.manual.filter(r=>r!==t.source)}
    persist()
   }
   if(restart){repaint();showToast('已重新开始计时','Timer restarted')}
   else{state.recordId='';returnToPrevious('icecream');showToast('已取消计时','Timer cancelled')}
  }
 })
}

function renderCupEdit() {
  if (!Object.keys(CUP_DEFINITIONS).length) return mobilePage({titleZh:"我的杯子",titleEn:"My cups",back:"icecream",body:`<div class="card empty-state"><p>${T("请先添加一个杯子","Add a cup first")}</p>${button("添加杯子","Add cup","","primary",true,'data-action="add-cup"')}</div>`});
  const cup = getCupProfile(state.cup);
  return mobilePage({
    titleZh: "编辑杯子",
    titleEn: "Edit cup",
    back: "cups",
    body: `
      <div class="section-block">${sectionHeading("基础资料", "Basic details")}
        <div class="card card-pad form-grid">
          <div class="field"><label for="cup-edit-name">${T("杯子名称", "Cup name")}</label><input id="cup-edit-name" maxlength="12" value="${escapeHtml(cup.name)}" /></div>
        </div>
      </div>
      <div class="section-block">${sectionHeading("识别颜色", "Identification color")}
        <div class="cup-color-options">
          ${CUP_COLOR_OPTIONS.map((option) => `<label class="cup-color-option" style="--option-color:${option.value}"><input type="radio" name="cup-color" value="${option.value}" ${option.value === cup.color ? "checked" : ""} /><span></span><strong>${T(option.zh, option.en)}</strong></label>`).join("")}
        </div>
      </div>
      <div class="sticky-actions">${button("保存修改", "Save changes", "", "primary", true, `data-action="save-cup"`)}</div>`,
  });
}

const RECIPE_SHELVES = [
  ["all", "全部食谱", "All recipes"],
  ["favorites", "我的收藏", "My favorites"],
  ["prepared", "已制作", "Previously prepared"],
];

const RECIPE_DIET_TAGS = [
  ["no-added-sugar", "无添加糖", "No added sugar"],
  ["high-protein", "高蛋白", "High protein"],
  ["fruit-only", "纯水果", "Fruit only"],
  ["vegan", "纯素", "Vegan"],
  ["dairy-free", "无乳制品", "Dairy-free"],
];

const RECIPE_TYPES = [
  ["fruit-ice-cream", "水果冰淇淋", "Fruit ice cream"],
  ["regular-ice-cream", "常规冰淇淋", "Ice cream"],
  ["gelato", "Gelato", "Gelato"],
  ["sorbet", "雪葩", "Sorbet"],
  ["frozen-yogurt", "冻酸奶", "Frozen yogurt"],
  ["milkshake", "奶昔", "Milkshake"],
  ["slush", "冰沙", "Slush"],
  ["low-fat-ice-cream", "低脂冰淇淋", "Low-fat ice cream"],
];

function recipeFilterChips(options, action, isSelected, label) {
  return `<div class="filter-options" role="group" aria-label="${label}">${options.map(([id, zh, en]) => {
    const selected = isSelected(id);
    return `<button type="button" class="chip ${selected ? "is-selected" : ""}" aria-pressed="${selected}" data-action="${action}" data-value="${escapeHtml(id)}">${escapeHtml(T(zh, en))}</button>`;
  }).join("")}</div>`;
}

function recipeCategoryTabs() {
  const dietTag = activeRecipeDietTag();
  const collectionLabel = T("食谱范围", "Recipe collection");
  const dietLabel = T("饮食标签", "Dietary tags");
  return `<div class="section-block recipe-library-filters">
    <div class="recipe-filter-heading">
      <h2>${collectionLabel}</h2>
    </div>
    ${recipeFilterChips(RECIPE_SHELVES, "recipe-shelf", (id) => id === state.recipeShelf, collectionLabel)}
    <div class="recipe-filter-heading"><h2>${dietLabel}</h2></div>
    ${recipeFilterChips(RECIPE_DIET_TAGS, "recipe-category", (id) => id === dietTag, dietLabel)}
  </div>`;
}

function recipeTypeFilters(type = state.recipeType) {
  return `<div class="section-block">${sectionHeading("冰品种类", "Dessert types")}
    ${recipeFilterChips(RECIPE_TYPES, "recipe-type", (id) => type === id, T("冰品种类", "Dessert types"))}
  </div>`;
}

function recipePersonalCategories() {
  const favorites = [...new Set(state.favoriteRecipes)].filter((index) => BATCH_RECIPE_SUGGESTIONS[index]);
  const entries = [
    ["favorites", "我的收藏", "My favorites", favorites],
    ["prepared-recipes", "我的制作", "Recipes I’ve made", preparedRecipeIndexes()],
  ];
  return `<div class="recipe-browse-grid recipe-personal-categories" role="group" aria-label="${T("我的食谱", "My recipes")}">
    ${entries.map(([route, zh, en, indexes]) => {
      const photo = indexes.length ? recipePhoto(getRecipe(indexes[0])) : "";
      return `<button type="button" class="recipe-browse-tile" data-route="${route}">
        ${photo ? `<img src="${photo}" width="48" height="48" alt="">` : ""}
        <span class="recipe-browse-copy"><strong>${T(zh, en)}</strong><small>${recipeBrowseCount(indexes.length)}</small></span>
      </button>`;
    }).join("")}
  </div>`;
}

function recipeBrowseGroups() {
  const recipes = BATCH_RECIPE_SUGGESTIONS.map((_, index) => getRecipe(index));
  const group = (id, title, options, matches) => ({
    id, title,
    entries: options.map(([key, zh, en, ...details]) => ({
      key: `${id}:${key}`, zh, en, recipes: matches(key, ...details),
    })).filter((entry) => entry.recipes.length),
  });

  return [
    group("type", ["冰品种类", "Dessert types"], RECIPE_TYPES,
      (type) => recipes.filter((recipe) => recipe.type === type)),
    group("diet", ["饮食偏好", "Dietary preferences"],
      [["low-sugar", "低添加糖", "Low added sugar"], ...RECIPE_DIET_TAGS],
      (tag) => matchingRecipes("", [tag])),
    group("ingredient", ["按食材找", "Ingredients"],
      RECIPE_DISCOVERY_INGREDIENTS.map(([zh, en, names]) => [zh, zh, en, names]),
      (key, names) => recipes.filter((recipe) => recipeHasAnyIngredient(recipe, names))),
    group("program", ["IM01 程序", "IM01 programs"], [
      ["ICE CREAM", "冰淇淋", "ICE CREAM"],
      ["LITE ICE CREAM", "轻盈冰淇淋", "LITE ICE CREAM"],
      ["SORBET", "雪葩", "SORBET"],
    ], (program) => recipes.filter((recipe) => recipe.program === program)),
  ].filter((section) => section.entries.length);
}

function recipeBrowseCount(count) {
  return T(`${count} 个食谱`, `${count} ${count === 1 ? "recipe" : "recipes"}`);
}

function recipeBrowseSection({ id, title, entries }) {
  return `<section class="recipe-browse-section" aria-labelledby="recipe-browse-${id}">
    <h2 id="recipe-browse-${id}">${T(...title)}</h2>
    <div class="recipe-browse-grid">${entries.map(({ key, zh, en, recipes }) => {
      const program = id === "program" && state.lang === "zh" ? `<small class="recipe-browse-program">${en}</small>` : "";
      return `<button type="button" class="recipe-browse-tile" data-action="open-recipe-category" data-value="${escapeHtml(key)}">
        <img src="${recipePhoto(recipes[0])}" width="48" height="48" loading="lazy" alt="">
        <span class="recipe-browse-copy"><strong>${T(zh, en)}</strong>${program}<small>${recipeBrowseCount(recipes.length)}</small></span>
      </button>`;
    }).join("")}</div>
  </section>`;
}

function renderRecipes() {
  const groups = recipeBrowseGroups();
  const sectionLabels = {
    type: ["冰品种类", "Types"],
    diet: ["饮食偏好", "Diets"],
    ingredient: ["食材", "Ingredients"],
    program: ["IM01 程序", "Programs"],
  };
  const tabs = [["all", "全部", "All"], ...groups.map(({ id }) => [id, ...sectionLabels[id]])];
  const group = groups.find(({ id }) => id === state.recipeBrowseSection);
  const active = group?.id || "all";

  return mobilePage({
    titleZh: "食谱分类", titleEn: "Recipe categories", back: "icecream", pageClass: "recipe-center-page",
    body: `<button type="button" class="recipe-library-search" data-route="recipe-search">
      <span class="recipe-search-icon" aria-hidden="true"></span>
      <span>${T("搜索食谱、食材或口味", "Search recipes, ingredients, or flavors")}</span>
    </button>
    <div class="recipe-browse-tabs" role="group" aria-label="${T("食谱浏览方式", "Browse recipes by")}">
      ${tabs.map(([id, zh, en]) => `<button type="button" data-action="select-recipe-browse-section" data-value="${id}" aria-pressed="${id === active}" aria-controls="recipe-browse-content">${T(zh, en)}</button>`).join("")}
    </div>
    <div id="recipe-browse-content">${group ? recipeBrowseSection(group) : `${recipePersonalCategories()}${groups.map(recipeBrowseSection).join("")}`}</div>`,
  });
}

function renderRecipeCategoryResults() {
  const groups = recipeBrowseGroups();
  const group = groups.find(({ entries }) => entries.some(({ key }) => key === state.recipeBrowseKey)) || groups[0];
  if (!group) return renderRecipes();
  const entry = group.entries.find(({ key }) => key === state.recipeBrowseKey) || group.entries[0];
  const count = entry.recipes.length;
  return mobilePage({
    titleZh: entry.zh, titleEn: entry.en, back: "recipes", pageClass: "recipe-center-page",
    captionZh: `${group.title[0]} · ${count} 个食谱`,
    captionEn: `${group.title[1]} · ${count} ${count === 1 ? "recipe" : "recipes"}`,
    body: `<section class="section-block">${recipeResultCards(entry.recipes)}</section>`,
  });
}

function renderRecipeResults() {
  const fromMaking = isMakingRecipeSearch();
  const recipes = matchingRecipeSearch(state.recipeQuery);
  const selectedType = !state.recipeQuery && RECIPE_TYPES.find(([id]) => id === recipeSearchType());
  const resultLabel = state.recipeQuery || (selectedType && T(selectedType[1], selectedType[2]));
  const searchLabel = resultLabel || T("搜索食谱、食材或口味", "Search recipes, ingredients, or flavors");
  return mobilePage({
    titleZh: "食谱结果", titleEn: "Recipe results", back: fromMaking ? "make-recipe" : state.recipeSearchOrigin === "icecream" ? "icecream" : "recipes", pageClass: "recipe-center-page",
    body: `<button type="button" class="recipe-library-search recipe-results-search" data-route="recipe-search" ${state.recipeQuery ? `aria-label="${escapeHtml(T(`修改搜索词：${state.recipeQuery}`, `Edit search: ${state.recipeQuery}`))}"` : ""}>
      <span class="recipe-search-icon" aria-hidden="true"></span>
      <span>${escapeHtml(searchLabel)}</span>
    </button>
    <p class="result-summary" role="status">${T(`找到 ${recipes.length} 个食谱`, `${recipeBrowseCount(recipes.length)} found`)}</p>
    ${recipes.length ? recipeResultCards(recipes) : `<p class="readable-copy">${T(state.recipeResultsFiltered ? "可返回筛选页调整条件。" : "试试其他关键词。", state.recipeResultsFiltered ? "Go back to adjust the filters." : "Try a different search term.")}</p>`}`,
  });
}

function recipeSearchTypeShortcuts(recipes) {
  const available = new Map();
  for (const recipe of recipes) {
    if (!available.has(recipe.type)) available.set(recipe.type, recipe);
  }
  const types = RECIPE_TYPES.filter(([id]) => available.has(id));
  if (!types.length) return "";
  return `<section class="section-block">
    <h3 class="recipe-search-section-title">${T("冰品种类", "Dessert types")}</h3>
    <div class="recipe-discovery-types">${types.map(([id, zh, en]) => `<button type="button" class="recipe-discovery-type" data-action="discover-recipe-type" data-value="${id}">
      <img src="${recipePhoto(available.get(id))}" width="64" height="64" alt="">
      <span>${T(zh, en)}</span>
    </button>`).join("")}</div>
  </section>`;
}

const RECIPE_DISCOVERY_INGREDIENTS = [
  ["草莓", "Strawberry", ["草莓"]],
  ["香蕉", "Banana", ["香蕉"]],
  ["酸奶", "Yogurt", ["原味酸奶", "希腊酸奶"]],
  ["芒果", "Mango", ["芒果"]],
  ["椰乳", "Coconut milk", ["椰乳"]],
  ["蓝莓", "Blueberry", ["蓝莓"]],
  ["牛奶", "Milk", ["牛奶"]],
  ["牛油果", "Avocado", ["牛油果"]],
  ["燕麦", "Oat", ["燕麦饮"]],
  ["可可", "Cocoa", ["可可粉"]],
];

function recipeHasAnyIngredient(recipe, names) {
  return recipe.ingredients.some(([zh]) => names.includes(zh));
}

function recipeSearchDiscovery(libraryRecipes) {
  const ingredients = libraryRecipes
    ? RECIPE_DISCOVERY_INGREDIENTS.filter(([, , names]) => libraryRecipes.some((recipe) => recipeHasAnyIngredient(recipe, names)))
    : [["草莓", "strawberry"], ["香蕉", "banana"], ["酸奶", "yogurt"], ["芒果", "mango"], ["椰乳", "coconut"]];
  if (!ingredients.length) return "";
  const action = libraryRecipes ? "discover-recipe-ingredient" : "search-term";
  return `<section class="section-block"><h3 class="recipe-search-section-title">${T("按食材发现", "Discover by ingredient")}</h3>
    <div class="chip-row search-history">${ingredients.map(([zh, en]) => `<button type="button" class="chip" data-action="${action}" data-value="${T(zh, en)}">${T(zh, en)}</button>`).join("")}</div>
  </section>`;
}

function highlightRecipeSearch(text, query) {
  const position = text.toLowerCase().indexOf(query.toLowerCase());
  if (position < 0) return escapeHtml(text);
  return `${escapeHtml(text.slice(0, position))}<mark>${escapeHtml(text.slice(position, position + query.length))}</mark>${escapeHtml(text.slice(position + query.length))}`;
}

function noMatchingRecipeMessage() {
  return `<p class="result-summary" role="status">${T("没有找到匹配的食谱", "No matching recipes")}</p>`;
}

function isEmptyMakingSearch() {
  const query = state.recipeSearchDraft.trim();
  return isMakingRecipeSearch() && Boolean(query) && !matchingRecipeSearch(query).length;
}

function recipeSearchContent(emptyMakingSearch) {
  const query = state.recipeSearchDraft.trim();
  if (emptyMakingSearch) return noMatchingRecipeMessage();
  if (isMakingRecipeSearch() && recipeSearchType()) {
    return recipeResultCards(matchingRecipeSearch(query));
  }
  if (state.route === "make-recipe" && state.batchSearchResults && query) {
    const matches = matchingRecipes(query, new Set());
    return `<p class="result-summary" role="status">${T(`找到 ${matches.length} 个食谱`, `${matches.length} recipes found`)}</p>${matches.length ? matches.map((recipe) => `<div class="batch-recipe-suggestion"><button type="button" class="batch-recipe-choice" data-batch-recipe="${recipe.index}"><strong>${escapeHtml(T(recipe.zh, recipe.en))}</strong><small>${escapeHtml(T(recipe.metaZh, recipe.metaEn))}</small><span class="selection-hint">${T("选择此食谱", "Choose recipe")}</span></button><button type="button" class="recipe-detail-link" data-batch-recipe-detail="${recipe.index}">${T("预览详情", "Preview")}</button></div>`).join("") : `<p class="result-summary">${T("未找到相关食谱，试试其他食材或口味", "No matching recipes. Try another ingredient or flavor.")}</p>${recipeSearchDiscovery()}`}`;
  }
  if (!query) {
    const editing = state.recipeHistoryEditing;
    const library = state.route === "recipe-search" && !isMakingRecipeSearch();
    const recipes = library ? matchingLibraryRecipes("", "", { applyFilters: false }) : undefined;
    return `<section class="section-block recipe-search-recent"><div class="recipe-search-section-heading"><h3 class="recipe-search-section-title">${T("历史搜索", "Recent searches")}</h3>${state.recipeSearchHistory.length ? `<div class="recipe-history-tools">${editing ? `<button type="button" data-action="clear-search-history">${T("清空全部", "Clear all")}</button>` : ""}<button type="button" data-action="edit-search-history" aria-label="${T(editing ? "完成历史管理" : "管理历史搜索", editing ? "Finish editing history" : "Manage search history")}">${editing ? T("完成", "Done") : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>`}</button></div>` : ""}</div><div class="chip-row search-history">${state.recipeSearchHistory.length ? state.recipeSearchHistory.map((term) => `<button type="button" class="chip recipe-history-chip" data-action="${editing ? "delete-search-history" : "search-term"}" data-value="${escapeHtml(term)}" ${editing ? `aria-label="${escapeHtml(T(`删除历史搜索：${term}`, `Delete recent search: ${term}`))}"` : ""}><span>${escapeHtml(term)}</span>${editing ? '<span aria-hidden="true">×</span>' : ""}</button>`).join("") : `<p class="result-summary">${T("还没有搜索记录", "No recent searches")}</p>`}</div></section>${library ? recipeSearchTypeShortcuts(recipes) : ""}${recipeSearchDiscovery(recipes)}`;
  }
  const recipes = state.route === "recipe-search"
    ? matchingRecipeSearch(query)
    : matchingRecipes(query, new Set());
  const ingredients = [...new Set(recipes.flatMap((recipe) => recipe.ingredients.map(([zh, en]) => T(zh, en))))].filter((ingredient) => ingredient.toLowerCase().includes(query.toLowerCase())).slice(0, 4);
  const suggestions = [...ingredients.map((term) => [term, T("食材", "Ingredient")]), ...recipes.map((recipe) => [T(recipe.zh, recipe.en), T("食谱", "Recipe")])].slice(0, 8);
  return `<p class="result-summary" role="status">${suggestions.length ? T("选择搜索建议，查看相关食谱", "Choose a suggestion to see matching recipes") : T("未找到相关食谱，试试其他食材或口味", "No matching recipes. Try another ingredient or flavor.")}</p><div class="recipe-search-suggestions">${suggestions.map(([term, kind]) => `<button type="button" class="recipe-search-suggestion" data-action="search-term" data-value="${escapeHtml(term)}"><span class="recipe-search-icon" aria-hidden="true"></span><span class="recipe-suggestion-name">${highlightRecipeSearch(term, query)}</span><small>${kind}</small><span aria-hidden="true">↗</span></button>`).join("")}</div>${suggestions.length ? "" : recipeSearchDiscovery(state.route === "recipe-search" && !isMakingRecipeSearch() ? matchingLibraryRecipes("", "", { applyFilters: false }) : undefined)}`;
}

function updateRecipeSearchContent() {
  const content = app.querySelector("#recipe-live-results");
  if (content) {
    const emptyMakingSearch = isEmptyMakingSearch();
    const types = app.querySelector("#recipe-search-types");
    if (types) types.hidden = emptyMakingSearch;
    content.innerHTML = recipeSearchContent(emptyMakingSearch);
    if (state.route === "make-recipe") content.hidden = !state.batchSearchOpen;
  }
  const clear = app.querySelector('[data-action="clear-recipe-search"]');
  if (clear) clear.hidden = !state.recipeSearchDraft;
}

function submitRecipeSearch(query, { fromDiscovery = false } = {}) {
  const term = query.trim();
  if (!term) return;
  if (state.route === "recipe-search" && !isMakingRecipeSearch()) state.recipeType = "";
  state.recipeQuery = term;
  if (!fromDiscovery) state.recipeSearchDraft = term;
  state.recipeHistoryEditing = false;
  saveRecipeSearch();
  if (state.route === "make-recipe") {
    state.batchSearchOpen = true;
    state.batchSearchResults = true;
    const input = app.querySelector("#recipe-query");
    if (input) input.value = term;
    updateRecipeSearchContent();
    return;
  }
  navigate("recipe-results");
}

function renderRecipeSearch() {
  const emptyMakingSearch = isEmptyMakingSearch();
  return mobilePage({
    titleZh: "搜索食谱", titleEn: "Search recipes", back: isMakingRecipeSearch() ? "make-recipe" : state.recipeSearchOrigin === "icecream" ? "icecream" : "recipes",
    pageClass: isMakingRecipeSearch() ? "" : "recipe-discovery-page",
    body: `<form class="recipe-search-page-bar" id="recipe-search-form" role="search"><div class="recipe-search-input"><span class="recipe-search-icon" aria-hidden="true"></span><input id="recipe-query" type="search" enterkeyhint="search" autocomplete="off" value="${escapeHtml(state.recipeSearchDraft)}" placeholder="${T("搜索食谱、食材或口味", "Recipes, ingredients, flavors")}" aria-label="${T("搜索食谱或食材", "Search recipes or ingredients")}" aria-controls="recipe-live-results" /><button type="button" class="recipe-search-clear" data-action="clear-recipe-search" aria-label="${T("清空搜索", "Clear search")}" ${state.recipeSearchDraft ? "" : "hidden"}>×</button></div><button class="recipe-search-action" type="submit">${T("搜索", "Search")}</button></form>
      ${isMakingRecipeSearch() ? `<div id="recipe-search-types" ${emptyMakingSearch ? "hidden" : ""}>${recipeTypeFilters(recipeSearchType())}</div>` : ""}
      <div id="recipe-live-results" class="section-block">${recipeSearchContent(emptyMakingSearch)}</div>`,
  });
}

function renderRecipeFilter() {
  const count = matchingLibraryRecipes(state.recipeQuery).length;
  return mobilePage({
    titleZh: "筛选食谱", titleEn: "Filter recipes", back: "recipe-results", pageClass: "recipe-center-page",
    right: `<button class="icon-button textual" data-action="reset-filters">${T("重置", "Reset")}</button>`,
    body: `${recipeCategoryTabs()}
      ${recipeTypeFilters()}
      <p class="result-summary">${T("分类依据演示配方，正式分类以整机食谱清单为准。", "Categories use demo recipes. Refer to the final product recipe list for official categories.")}</p>
      <div class="sticky-actions">${button(`查看 ${count} 个食谱`, `View ${count} recipes`, "recipe-results", "primary", true)}</div>`,
  });
}

function getRecipe(index = state.detailRecipeIndex) {
  const safeIndex = BATCH_RECIPE_SUGGESTIONS[index] ? Number(index) : 0;
  return { ...BATCH_RECIPE_SUGGESTIONS[safeIndex], ...RECIPE_DETAILS[safeIndex], index: safeIndex };
}

function matchingRecipes(query = state.recipeQuery, filters = state.filters) {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return BATCH_RECIPE_SUGGESTIONS.map((_, index) => getRecipe(index)).filter((recipe) => {
    const text = `${recipe.zh} ${recipe.en} ${recipe.keywords} ${recipe.metaZh} ${recipe.metaEn} ${recipe.ingredients.map(([zh, en]) => `${zh} ${en}`).join(" ")}`.toLowerCase();
    if (!tokens.every((token) => text.includes(token))) return false;
    const programs = [...filters].filter((filter) => ["ice-cream", "sorbet", "lite"].includes(filter));
    if (programs.length && !programs.some((filter) => recipe.program === { "ice-cream": "ICE CREAM", sorbet: "SORBET", lite: "LITE ICE CREAM" }[filter])) return false;
    return [...filters].every((filter) => {
      if (filter === "dairy-free") return recipe.tags.includes("vegan") && !recipe.allergens.includes("dairy");
      if (["low-sugar", "no-added-sugar", "high-protein", "fruit-only", "vegan"].includes(filter)) return recipe.tags.includes(filter);
      return true;
    });
  });
}

function activeRecipeDietTag() {
  return [...state.filters].findLast((tag) => RECIPE_DIET_TAGS.some(([id]) => id === tag));
}

function resetRecipeFilters() {
  state.filters.clear();
  state.recipeShelf = "all";
  state.recipeType = "";
}

function matchingLibraryRecipes(query, type = state.recipeType, { applyFilters = true } = {}) {
  const counts = applyFilters && state.recipeShelf === "prepared" ? preparedRecipeCounts() : null;
  const dietTag = applyFilters ? activeRecipeDietTag() : null;
  const normalized = ingredientNameKey(query);
  const ingredient = RECIPE_DISCOVERY_INGREDIENTS.find(([zh, en]) => normalized === ingredientNameKey(zh) || normalized === ingredientNameKey(en));
  return matchingRecipes(ingredient ? "" : query, dietTag ? [dietTag] : []).filter((recipe) => {
    if (ingredient && !recipeHasAnyIngredient(recipe, ingredient[2])) return false;
    if (applyFilters && state.recipeShelf === "favorites" && !state.favoriteRecipes.includes(recipe.index)) return false;
    if (counts && !counts.has(recipe.index)) return false;
    return !type || recipe.type === type;
  });
}

function isMakingRecipeSearch() {
  return state.recipeSearchOrigin === "make-recipe"
    && (state.route === "recipe-search" || state.route === "recipe-results");
}

function recipeSearchType() {
  return isMakingRecipeSearch() ? state.makingRecipeType : state.recipeType;
}

function matchingRecipeSearch(query) {
  if (!isMakingRecipeSearch()) {
    const isResult = state.route === "recipe-results";
    return matchingLibraryRecipes(query, isResult ? state.recipeType : "", {
      applyFilters: isResult && state.recipeResultsFiltered,
    });
  }
  const type = recipeSearchType();
  return matchingRecipes(query, new Set()).filter((recipe) => !type || recipe.type === type);
}

function recipeResultCards(recipes) {
  return recipes.length ? `<div class="recipe-grid">${recipes.map((recipe) => recipeCard({ flavor: recipe.flavor, titleZh: recipe.zh, titleEn: recipe.en, metaZh: recipe.metaZh, metaEn: recipe.metaEn, recipeIndex: recipe.index })).join("")}</div>` : `<div class="empty-state card"><h3>${T("没有找到匹配的食谱", "No matching recipes")}</h3><p>${T("试试其他关键词，或减少筛选条件。", "Try another keyword or fewer filters.")}</p>${button("重置筛选", "Reset filters", "", "secondary", false, 'data-action="reset-filters"')}</div>`;
}

function recipeAllergenLabel(recipe) {
  const labels = { dairy: ["乳制品", "Dairy"], oats: ["燕麦", "Oats"], nuts: ["坚果", "Nuts"], egg: ["鸡蛋", "Egg"], soy: ["大豆", "Soy"] };
  return recipe.allergens.length ? recipe.allergens.map((allergen) => T(...labels[allergen])).join(" · ") : T("配方未列出常见过敏原", "No common allergens listed in this recipe");
}

function getRecipeIngredients(portion, index = state.detailRecipeIndex) {
  return getRecipe(index).ingredients.map(([zh, en, grams]) => [zh, en, `${Math.round(grams * Number(portion) / 250 * 10) / 10} g`]);
}

function recipeIngredientRows(ingredients) {
  return ingredients.map(([zh, en, amount]) => `<div class="ingredient-row"><span>${T(zh, en)}</span><span>${amount}</span></div>`).join("");
}

function updateRecipeDetailPortion() {
  app.querySelectorAll('[data-action="select-portion"]').forEach((buttonElement) => {
    const selected = buttonElement.dataset.value === state.portion;
    buttonElement.classList.toggle("is-selected", selected);
    buttonElement.setAttribute("aria-pressed", String(selected));
  });
  const ingredientList = app.querySelector("[data-recipe-ingredients]");
  if (ingredientList) ingredientList.innerHTML = recipeIngredientRows(getRecipeIngredients(state.portion, state.route === "make-portion" ? state.batchRecipeIndex : state.detailRecipeIndex));

}

function recipeSafetyCard(recipe) {
  return `<section class="recipe-safety-card is-warning section-block" aria-labelledby="recipe-allergen-title">
    <h2 id="recipe-allergen-title">${T("潜在过敏原", "Potential allergens")}</h2>
    <p>${recipeAllergenLabel(recipe)}</p>
    <p>${T("制作前请核对食材包装上的配料及交叉接触提示。", "Before making, check ingredient labels and cross-contact warnings.")}</p>
  </section>`;
}

function recipeStepInstructions() {
  return [
    {
      media: "prep",
      title: T("准备食材", "Prepare ingredients"),
      copy: T("按食谱用量准备食材，水果按需洗净、去皮、去核。", "Measure the ingredients according to the recipe; wash, peel, and pit fruit as needed."),
    },
    {
      media: "fill",
      title: T("混合并装杯", "Blend and fill"),
      copy: T("混合均匀，装杯不超过 MAX FILL 线。", "Blend evenly and fill below the MAX FILL line."),
    },
    {
      media: "freeze",
      title: T("冷冻后上机制作", "Freeze, then process"),
      copy: T("密封水平冷冻 24 小时，确认冻实后在机器面板选择推荐程序。", "Seal and freeze level for 24 hours. Confirm fully frozen, then select the recommended program on the machine."),
    },
  ];
}

function recipeStepCards(steps) {
  return `<ol class="recipe-step-list" role="list">${steps.map(({ media, visual, title, copy, badge = "" }, index) => `
    <li class="recipe-step-card">
      <div class="recipe-step-header">
        <span class="recipe-step-number" aria-hidden="true">${index + 1}</span>
        <h4>${title}</h4>
      </div>
      ${visual || `<img class="recipe-step-image" src="../../assets/recipe-steps/${media}.gif" width="576" height="288" alt="">`}
      <p>${copy}</p>
      ${badge}
    </li>`).join("")}</ol>`;
}

function recipeMakingSteps(illustrated = false) {
  const steps = recipeStepInstructions();
  return `<section class="section-block recipe-making-steps">
    ${sectionHeading("制作步骤", "Steps")}
    ${illustrated ? recipeStepCards(steps) : `<div class="timeline">${steps.map(({ title, copy }) => `<div class="timeline-row"><h3>${title}</h3><p>${copy}</p></div>`).join("")}</div>`}
  </section>`;
}

function renderRecipeDetail() {
  const recipe = getRecipe();
  const savedRecipe = state.favoriteRecipes.includes(recipe.index);
  const choosingForBatch = state.recipeOrigin === "make-recipe" || (state.recipeOrigin === "recipe-results" && state.recipeSearchOrigin === "make-recipe");
  return mobilePage({
    titleZh: "食谱详情", titleEn: "Recipe detail", back: state.recipeOrigin || "recipes",
    pageClass: "recipe-detail-page",
    footerClass: "flow-actions recipe-actions",
    footerActions: `${button(savedRecipe ? "♥ 已收藏" : "♡ 收藏", savedRecipe ? "♥ Saved" : "♡ Save", "", "secondary", false, `data-action="toggle-favorite" aria-pressed="${savedRecipe}"`)}
      ${button(choosingForBatch ? "选择此食谱" : "开始制作", choosingForBatch ? "Choose recipe" : "Start making", "", "primary", false, 'data-action="use-recipe"')}`,
    body: `${recipePhoto(recipe) ? `<img class="recipe-detail-image" src="${recipePhoto(recipe)}" alt="${escapeHtml(T(recipe.zh, recipe.en))}" />` : `<div class="recipe-art ${recipe.flavor} recipe-detail-image" role="img" aria-label="${T(recipe.zh, recipe.en)}"></div>`}
      <h2 class="recipe-detail-title">${T(recipe.zh, recipe.en)}</h2>
      ${recipeSafetyCard(recipe)}
      ${makingPortionPicker()}
      <div class="section-block">${sectionHeading("食材用量", "Ingredients")}<div class="card card-pad" data-recipe-ingredients>${recipeIngredientRows(getRecipeIngredients(state.makingPortion))}</div></div>
      <div class="section-block">${sectionHeading("时间与程序", "Timing & program")}<div class="metrics-grid"><div class="metric-item"><span>${T("准备", "Prep")}</span><strong>15 min</strong></div><div class="metric-item"><span>${T("冷冻计时", "Freeze timer")}</span><strong>24 h</strong></div><div class="metric-item"><span>${T("机器程序", "Program")}</span><strong>${recipe.program}</strong></div></div></div>
      ${recipeMakingSteps(true)}`,
  });
}

function renderFavorites() {
  return mobilePage({titleZh: "我的收藏", titleEn: "Favorites", back: contextualBack("icecream-mine"), body: state.favoriteRecipes.length ? recipeResultCards(state.favoriteRecipes.map((index) => getRecipe(index))) : `<div class="empty-state card">${T("还没有收藏，去食谱详情收藏喜欢的口味吧。", "No favorites yet. Save a recipe from its detail page.")}</div>`});
}

function renderPreparedRecipes() {
  const recipes = preparedRecipeIndexes().map((index) => getRecipe(index));
  const back = contextualBack("icecream-mine");
  return mobilePage({
    titleZh: back === "recipes" ? "我的制作" : "我做过的",
    titleEn: "Recipes I’ve made",
    back,
    body: recipes.length ? recipeResultCards(recipes) : `<div class="empty-state card">${T("冷冻倒计时结束后，做过的食谱会显示在这里。", "Recipes appear here after their freezer timer ends.")}</div>`,
  });
}

function renderRecent() {
  return mobilePage({titleZh: "最近查看", titleEn: "Recently viewed", back: contextualBack("icecream-mine"), body: state.recentRecipes.length ? recipeResultCards(state.recentRecipes.map((index) => getRecipe(index))) : `<div class="empty-state card">${T("还没有浏览记录，先去看看食谱吧。", "No recently viewed recipes. Explore the recipe center.")}</div>`});
}

function renderMakeRecipe() {
  return mobilePage({
    titleZh: "选择食谱",
    titleEn: "Choose recipe",
    captionZh: "步骤 1/4",
    captionEn: "Step 1/4",
    back: "icecream",
    body: `
      ${stepper(1)}
      ${pageIntro("创建制作批次", "Create a batch", "今天想做什么？", "What would you like to make?", "选择一个食谱后，APP 会保存当前食谱版本快照。", "After you choose a recipe, the app saves the current recipe version snapshot.")}
      <div class="search-box" data-route-card="recipe-search" tabindex="0"><span>${T("搜索食谱或食材", "Search recipes or ingredients")}</span></div>
      <div class="section-block">${sectionHeading("最近制作", "Recently made")}
        <div class="stack">
          ${choiceCard({ id: "strawberry", selected: true, titleZh: "草莓酸奶冰淇淋", titleEn: "Strawberry yogurt ice cream", descZh: "上次：9 月 7 日 · 250 mL", descEn: "Last made Sep 7 · 250 mL" })}
          ${choiceCard({ id: "mango", selected: false, titleZh: "芒果椰乳雪葩", titleEn: "Mango coconut sorbet", descZh: "上次：9 月 3 日 · 500 mL", descEn: "Last made Sep 3 · 500 mL" })}
        </div>
      </div>
      <div class="section-block">${sectionHeading("推荐食谱", "Recommended recipes", "全部食谱", "All recipes", "recipes")}
        <div class="recipe-grid">
          ${recipeCard({ flavor: "avocado", titleZh: "牛油果香蕉", titleEn: "Avocado banana", metaZh: "宝宝阶段 · 低添加糖", metaEn: "Baby-friendly · Low added sugar" })}
          ${recipeCard({ flavor: "yogurt", titleZh: "蓝莓希腊酸奶", titleEn: "Blueberry Greek yogurt", metaZh: "高蛋白", metaEn: "High protein" })}
        </div>
      </div>
      <div class="sticky-actions">${button("下一步：选择成员", "Next: choose member", "make-member", "primary", true)}</div>`,
  });
}

function renderMakeMember() {
  const memberChoice = (id, avatar, titleZh, titleEn, descZh, descEn) => choiceCard({ id, avatar, selected: state.member === id, titleZh, titleEn, descZh, descEn, action: "select-member" });
  return mobilePage({
    titleZh: "选择食用成员",
    titleEn: "Choose who will eat it",
    captionZh: "步骤 2/4",
    captionEn: "Step 2/4",
    back: "make-recipe",
    body: `
      ${stepper(2)}
      ${pageIntro("成员适配", "Member fit", "这杯准备给谁？", "Who is this batch for?", "成员信息用于提示过敏原、饮食限制和份量建议。", "Member profiles help surface allergens, dietary restrictions, and portion guidance.")}
      <div class="stack">
        ${memberChoice("mia", "M", "Mia · 18 个月", "Mia · 18 months", "花生过敏 · 偏好低甜度", "Peanut allergy · Prefers low sweetness")}
        ${memberChoice("hui", "L", "Lucky", "Lucky", "花生过敏 · 偏好低添加糖", "Peanut allergy · Prefers low added sugar")}
        ${memberChoice("family", "3", "家庭分享", "Family sharing", "3 位成员 · 需要逐一核对", "3 members · Review each profile")}
      </div>
      <div class="alert warning section-block"><strong>${T("检测到成员档案中的过敏原", "Allergen found in member profile")}</strong>${T("Mia：花生过敏。当前食谱无花生配料，但请检查酸奶包装上的交叉接触信息。", "Mia: peanut allergy. The current recipe has no peanut ingredient, but check the yogurt package for cross-contact information.")}</div>
      <div class="section-block">${sectionHeading("食谱适配结果", "Recipe fit")}
        <div class="card card-pad stack compact">
          ${listRow("年龄阶段", "Life stage", "食谱适用于 12 个月以上", "Recipe is suitable for 12+ months", "", statusPill("适用", "Suitable", "success"))}
          ${listRow("花生", "Peanut", "配方未包含；仍需检查包装", "Not in recipe; check packaging", "", statusPill("需核对", "Review", "warning"))}
          ${listRow("甜度偏好", "Sweetness preference", "可不添加额外糖", "No added sugar needed", "", statusPill("匹配", "Matches", "success"))}
        </div>
      </div>
      <div class="sticky-actions">${button("已核对，继续", "Reviewed, continue", "make-recipe", "primary", true)}</div>`,
  });
}

function renderMakePortion() {
  const ratio = Number(state.portion) / 250;
  const rows = [
    ["草莓", "Strawberries", `${Math.round(175 * ratio)} g`],
    ["原味酸奶", "Plain yogurt", `${Math.round(125 * ratio)} g`],
    ["香蕉", "Banana", `${Math.round(75 * ratio)} g`],
  ];
  return mobilePage({
    titleZh: "份量与食材",
    titleEn: "Portion & ingredients",
    captionZh: "步骤 3/4",
    captionEn: "Step 3/4",
    back: "make-member",
    body: `
      ${stepper(3)}
      ${pageIntro("按杯量换算", "Scaled to cup volume", "选择制作份量", "Choose a portion", "食材用量会随份量同步换算，并保存到本次批次快照。", "Ingredient amounts scale with the portion and are saved in this batch snapshot.")}
      <div class="portion-selector">${["50", "100", "250", "500"].map((value) => `<button type="button" class="${state.portion === value ? "is-selected" : ""}" data-action="select-portion" data-value="${value}">${value}</button>`).join("")}</div>
      <div class="section-block">${sectionHeading("换算后的食材", "Scaled ingredients")}
        <div class="card card-pad">${rows.map(([zh, en, amount]) => `<div class="ingredient-row"><span>${T(zh, en)}</span><span>${amount}</span></div>`).join("")}</div>
      </div>
      <div class="section-block">${sectionHeading("替换与安全确认", "Substitution & safety")}
        <div class="card card-pad stack compact">
          ${listRow("原味酸奶", "Plain yogurt", "保留原配方", "Keep original ingredient", "", T("未替换", "No change"))}
          ${listRow("香蕉", "Banana", "用于自然甜味与质地", "Adds natural sweetness and texture", "", T("保留", "Keep"))}
          ${listRow("额外糖", "Added sugar", "根据 Mia 偏好不添加", "Omitted for Mia's preference", "", T("不添加", "Omit"))}
        </div>
      </div>
      <div class="alert info"><strong>${T("程序与份量是操作指引", "Program and portion are operating guidance")}</strong>${T("稍后请在机器面板选择对应程序与份量，并在机器本体启动。", "Later, choose the matching program and portion on the machine and start it physically.")}</div>
      <div class="sticky-actions">${button("下一步：选择杯子", "Next: choose cup", "make-cup", "primary", true)}</div>`,
  });
}

function renderMakeCup() {
  const cupOption = (id, titleZh, titleEn, descZh, descEn, disabled = false) => `<article class="card choice-card ${state.cup === id ? "is-selected" : ""}" ${disabled ? "aria-disabled=\"true\"" : `data-action="select-cup" data-value="${id}" tabindex="0"`} style="${disabled ? "opacity:.52" : ""}"><span class="radio-indicator"></span><div><h3>${T(titleZh, titleEn)}</h3><p>${T(descZh, descEn)}</p></div>${disabled ? statusPill("使用中", "In use", "info") : state.cup === id ? statusPill("已选择", "Selected", "success") : ""}</article>`;
  return mobilePage({
    titleZh: "选择杯子",
    titleEn: "Choose cup",
    captionZh: "步骤 4/4",
    captionEn: "Step 4/4",
    back: "make-recipe",
    body: `
      ${stepper(4)}
      ${pageIntro("实体杯对应", "Physical cup match", "选择一个空闲杯子", "Choose an available cup", "请按杯子名称确认要使用的实体杯。", "Use the cup name to identify the physical cup.")}
      <div class="stack">
        ${cupOption("cup-1", "CUP 1 · 森林绿", "CUP 1 · Forest green", "草莓酸奶冰淇淋冷冻中，不能覆盖", "Strawberry yogurt ice cream is freezing and cannot be overwritten", true)}
        ${cupOption("cup-2", "CUP 2 · 蜂蜜棕", "CUP 2 · Honey brown", "有余量，清空并清洁后可使用", "Has leftovers; empty and clean before reuse", true)}
        ${cupOption("cup-3", "CUP 3 · 雾紫", "CUP 3 · Mist purple", "空闲 · 适合本次 250 mL 批次", "Available · Fits this 250 mL batch")}
      </div>
      <div class="alert success section-block"><strong>${T("请拿取 CUP 3", "Use CUP 3")}</strong>${T("装杯前确认拿对了杯子。", "Check that you have the right cup before filling it.")}</div>
      <div class="sticky-actions">${button("创建批次并开始备料", "Create batch and start prep", "prep", "primary", true)}</div>`,
  });
}

function renderPrep() {
  const steps = [
    ["称量 175 g 草莓", "Weigh 175 g strawberries", "洗净、去蒂后称量", "Wash and hull before weighing"],
    ["加入 125 g 原味酸奶", "Add 125 g plain yogurt", "检查包装上的过敏原信息", "Check the package allergen label"],
    ["加入 75 g 香蕉", "Add 75 g banana", "切成小块，便于混合", "Cut into small pieces for blending"],
    ["混合至顺滑", "Blend until smooth", "不要加入大块或坚硬配料", "Do not add large or hard pieces"],
  ];
  return mobilePage({
    titleZh: "备料清单",
    titleEn: "Prep checklist",
    captionZh: "CUP 3 · 250 mL",
    captionEn: "CUP 3 · 250 mL",
    back: "make-cup",
    body: `
      ${pageIntro("草莓酸奶冰淇淋", "Strawberry yogurt ice cream", "按顺序完成备料", "Prepare in order", "每完成一步即可勾选，方便中途离开后继续。", "Check off each step so you can resume after a pause.")}
      <div class="progress-track"><div class="progress-fill" style="width:${(state.prepSteps.size / steps.length) * 100}%"></div></div>
      <p style="margin:7px 0 14px;color:var(--muted-foreground);font-size:9px">${T(`已完成 ${state.prepSteps.size}/${steps.length}`, `${state.prepSteps.size}/${steps.length} completed`)}</p>
      <div class="stack">${steps.map(([titleZh, titleEn, descZh, descEn], index) => `<article class="card choice-card ${state.prepSteps.has(index) ? "is-complete" : ""}" data-action="toggle-prep" data-value="${index}" tabindex="0"><span class="check-indicator"></span><div><h3>${T(titleZh, titleEn)}</h3><p>${T(descZh, descEn)}</p></div><span class="mini-badge">${String(index + 1).padStart(2, "0")}</span></article>`).join("")}</div>
      <div class="alert warning section-block"><strong>${T("食材安全检查", "Ingredient safety check")}</strong>${T("使用未开封或储存状态良好的食材；给宝宝食用时遵循家庭医生建议。", "Use unopened or properly stored ingredients; follow your clinician's advice for baby feeding.")}</div>
      <div class="sticky-actions">${button("继续装杯", "Continue to filling", "fill-cup", state.prepSteps.size === steps.length ? "primary" : "secondary", true)}</div>`,
  });
}

function renderFillCup() {
  return mobilePage({
    titleZh: "装杯检查",
    titleEn: "Fill the cup",
    captionZh: "CUP 3 · 雾紫",
    captionEn: "CUP 3 · Mist purple",
    back: "prep",
    body: `
      <div class="card card-pad" style="text-align:center;padding-top:24px">
        <div style="position:relative;width:128px;height:170px;margin:0 auto 18px;border:6px solid var(--colors-grays-200);border-radius:22px 22px 42px 42px;background:linear-gradient(180deg,var(--card),#e6c5cf 72%)">
          <div style="position:absolute;left:-6px;right:-6px;top:48px;border-top:2px dashed var(--status-warning)"></div>
          <span style="position:absolute;right:-54px;top:39px;color:var(--status-warning);font-size:9px">MAX FILL</span>
          <div style="position:absolute;left:-11px;right:-11px;top:-17px;height:26px;border-radius:14px;background:#a69ea2"></div>
        </div>
        <h2 style="margin:0;font:var(--type-weight-light) var(--type-heading-l-font-size)/var(--type-heading-l-line-height) var(--font-brand)">${T("不要超过 MAX FILL 线", "Stay below the MAX FILL line")}</h2>
        <p style="margin:7px 0 0;color:var(--muted-foreground);font-size:10px;line-height:16px">${T("留出膨胀空间，擦净杯口后盖紧密封杯盖。", "Leave expansion room, wipe the rim, and secure the storage lid.")}</p>
      </div>
      <div class="section-block">${sectionHeading("完成前核对", "Final checks")}
        <div class="card card-pad stack compact">
          ${listRow("实体杯", "Physical cup", "CUP 3 · 雾紫色标签", "CUP 3 · Mist-purple label", "", statusPill("已核对", "Checked", "success"))}
          ${listRow("装杯高度", "Fill level", "混合液低于 MAX FILL", "Mixture is below MAX FILL", "", statusPill("已核对", "Checked", "success"))}
          ${listRow("杯盖密封", "Storage lid", "杯口干净，杯盖已盖紧", "Rim is clean and lid is secured", "", statusPill("已核对", "Checked", "success"))}
        </div>
      </div>
      <div class="sticky-actions">${button("确认装杯完成", "Confirm filling complete", "freeze-confirm", "primary", true)}</div>`,
  });
}

function renderFreezeConfirm() {
  return mobilePage({
    titleZh: "确认入冻",
    titleEn: "Confirm freezing",
    back: "fill-cup",
    body: `
      ${pageIntro("预冻管理", "Pre-freeze tracking", "杯子什么时候放入冷冻室？", "When did the cup go into the freezer?", "请记录实际时间，APP 将据此推算预计可上机制作时间。", "Record the actual time so the app can estimate when the batch may be ready.")}
      <div class="form-grid">
        <div class="field"><label>${T("日期", "Date")}</label><input value="2026-09-09" aria-label="${T("入冻日期", "Freezer date")}" /></div>
        <div class="field"><label>${T("时间", "Time")}</label><input value="19:10" aria-label="${T("入冻时间", "Freezer time")}" /></div>
        <div class="field"><label>${T("冷冻室位置（可选）", "Freezer location (optional)")}</label><select><option>${T("主冷冻室 · 中层", "Main freezer · Middle shelf")}</option><option>${T("主冷冻室 · 下层", "Main freezer · Lower shelf")}</option></select></div>
      </div>
      <article class="card time-hero section-block"><p>${T("预计可上机制作时间", "Estimated ready time")}</p><div class="time-value">19:10</div><p>${T("明天 · 预冻 24 小时", "Tomorrow · Freeze 24 hours")}</p>${sourceNote()}</article>
      <div class="alert info section-block"><strong>${T("允许 Momcozy 通知后，到时自动提醒", "Allow Momcozy notifications for automatic reminders")}</strong>${T("到时提醒只依据你记录的时间，不表示机器或冷冻室已检测完成。", "The reminder uses your recorded time only; it does not mean the machine or freezer detected completion.")}</div>
      <div class="sticky-actions">${button("开始计时", "Start timer", "freeze-countdown", "primary", true)}</div>`,
  });
}

function renderFreezeCountdown() {
  return mobilePage({
    titleZh: "冷冻中",
    titleEn: "Freezing",
    captionZh: "CUP 3",
    captionEn: "CUP 3",
    back: "task-detail",
    body: `
      <article class="card time-hero" style="padding-top:32px;padding-bottom:28px">
        ${statusPill("冷冻中", "Freezing", "info")}
        <div class="time-value">17:42:18</div>
        <p>${T("距离预计可上机制作时间", "Until estimated ready time")}</p>
        <div class="progress-track" style="margin:20px 12px 0"><div class="progress-fill" style="width:8%"></div></div>
        ${sourceNote()}
      </article>
      <div class="section-block">${sectionHeading("本次批次", "This batch")}
        <div class="card card-pad stack compact">
          ${listRow("草莓酸奶冰淇淋", "Strawberry yogurt ice cream", "Mia · 250 mL", "Mia · 250 mL", "recipe-detail")}
          ${listRow("实际入冻", "Recorded freezer time", "今天 19:10", "Today 7:10 PM", "", T("可修改", "Editable"))}
          ${listRow("最早可上机制作", "Earliest ready", "明天 19:10", "Tomorrow 7:10 PM", "", T("24 小时", "24 hours"))}
        </div>
      </div>
      <div class="section-block">${sectionHeading("预冻建议", "Freezing tips")}
        <div class="alert info"><strong>${T("保持杯子水平放置", "Keep the cup level")}</strong>${T("避免放在冷冻室门侧；不要在冷冻过程中反复打开杯盖。", "Avoid the freezer door area and do not repeatedly open the lid during freezing.")}</div>
      </div>
      <div class="sticky-actions"><div class="button-row">${button("修改时间", "Edit time", "freeze-confirm", "secondary", true)}${button("查看预计完成", "View ready state", "freeze-ready", "primary", true)}</div></div>`,
  });
}

function renderFreezeReady() {
  return mobilePage({
    titleZh: "预计可上机制作",
    titleEn: "Estimated ready",
    captionZh: "CUP 3",
    captionEn: "CUP 3",
    back: "tasks",
    body: `
      <div class="empty-state card" style="min-height:330px;margin-top:6px"><div class="empty-art"></div><span class="status-pill success">${T("预计已完成预冻", "Estimated pre-freeze complete")}</span><h3 style="margin-top:12px">${T("可以去机器制作了", "Ready to continue at the machine")}</h3><p>${T("请从冷冻室取出 CUP 3，并在机器本体完成安装、程序选择和启动。", "Take CUP 3 from the freezer, then complete assembly, program selection, and start on the machine.")}</p>${sourceNote()}</div>
      <div class="alert warning section-block"><strong>${T("请以实际冻结状态为准", "Check the actual frozen state")}</strong>${T("这是根据入冻时间推算的提醒。如果食材仍未完全冻实，请继续冷冻。", "This reminder is estimated from time. If the mixture is not fully frozen, keep freezing.")}</div>
      <div class="section-block">${sectionHeading("准备带到机器旁", "Bring to the machine")}
        <div class="card card-pad stack compact">
          ${listRow("CUP 3 · 雾紫", "CUP 3 · Mist purple", "草莓酸奶冰淇淋 · 250 mL", "Strawberry yogurt ice cream · 250 mL", "cup-detail")}
          ${listRow("推荐程序", "Recommended program", "ICE CREAM", "ICE CREAM", "programs")}
          ${listRow("机器份量", "Machine portion", "250 mL", "250 mL", "programs")}
        </div>
      </div>
      <div class="sticky-actions">${button("开始安装检查", "Start assembly check", "machine-precheck", "primary", true)}</div>`,
  });
}

function renderMachinePrecheck() {
  const checks = [
    ["杯体与杯底无裂纹", "Cup and base have no cracks"],
    ["搅拌刀已正确装入刀轴", "Paddle is correctly attached to the spindle"],
    ["搅拌杯盖已锁紧", "Processing lid is locked"],
    ["杯子已放入外碗并到位", "Cup is seated in the outer bowl"],
    ["机头已向下锁定", "Machine head is locked down"],
  ];
  return mobilePage({
    titleZh: "安装检查",
    titleEn: "Assembly check",
    captionZh: "在机器旁完成",
    captionEn: "Complete at the machine",
    back: "freeze-ready",
    body: `
      ${pageIntro("启动前人工检查", "Manual pre-start check", "确保每个部件安装到位", "Make sure every part is secure", "APP 只提供操作指引，最终请以机器说明书和实际安装为准。", "The app provides guidance; always follow the product manual and physical assembly.")}
      <div class="stack">${checks.map(([zh, en], index) => `<article class="card choice-card ${index < 4 ? "is-complete" : ""}"><span class="check-indicator"></span><div><h3>${T(zh, en)}</h3><p>${index === 4 ? T("请到机器旁完成最后确认", "Complete the final check at the machine") : T("已由你确认", "Confirmed by you")}</p></div><span class="mini-badge">${index + 1}/5</span></article>`).join("")}</div>
      <div class="alert danger section-block"><strong>${T("发现损伤时不要继续", "Do not continue if parts are damaged")}</strong>${T("刀轴、杯体或塑料部件出现裂纹、变形或碎屑时，请停止使用并联系客服。", "Stop using the product and contact support if the spindle, cup, or plastic parts are cracked, deformed, or shedding fragments.")}</div>
      <div class="sticky-actions">${button("全部已检查，查看程序", "All checked, view program", "machine-program", "primary", true)}</div>`,
  });
}

function renderMachineProgram() {
  return mobilePage({
    titleZh: "程序与份量指引",
    titleEn: "Program & portion guide",
    captionZh: "在机器本体操作",
    captionEn: "Use the machine controls",
    back: "machine-precheck",
    body: `
      <article class="hero-card" style="min-height:220px">
        <div class="hero-copy"><p class="eyebrow">${T("机器面板", "Machine panel")}</p><h2>ICE CREAM</h2><p>${T("份量选择：250 mL", "Portion: 250 mL")}</p></div>${machineArt()}
      </article>
      <div class="section-block">${sectionHeading("请在机器上完成", "Complete on the machine")}
        <div class="timeline">
          <div class="timeline-row"><h3>${T("选择 ICE CREAM", "Choose ICE CREAM")}</h3><p>${T("确认面板上的程序图标和名称。", "Confirm the program label and icon on the panel.")}</p></div>
          <div class="timeline-row"><h3>${T("选择 250 mL", "Choose 250 mL")}</h3><p>${T("与本次食谱份量保持一致。", "Match the portion used for this recipe.")}</p></div>
          <div class="timeline-row"><h3>${T("按机器启动键", "Press start on the machine")}</h3><p>${T("启动需要在设备本体完成，APP 不提供远程启动。", "Starting happens on the product itself; the app does not offer remote start.")}</p></div>
        </div>
      </div>
      <div class="alert info"><strong>${T("制作过程中可离开此页面", "You may leave this page during processing")}</strong>${T("当前版本不会显示机器实时进度。制作结束后，请回来手动确认结果。", "This release does not show live machine progress. Return afterward to confirm the result manually.")}</div>
      <div class="alert warning section-block"><strong>${T("RE-SPIN / MIX-IN 由你主动决定", "RE-SPIN / MIX-IN are your choice")}</strong>${T("APP 不判断成品质地，也不会自动推荐额外程序。需要时请查看程序说明并自行选择。", "The app does not judge texture or automatically recommend another program. Review the program guide and decide yourself if needed.")}</div>
      <div class="sticky-actions">${button("我已在机器上启动", "I started it on the machine", "complete", "primary", true)}</div>`,
  });
}

function makingRecipeRow(recipe) {
  const name = `<span class="batch-recipe-name">${escapeHtml(T(recipe.zh, recipe.en))}</span>`;
  return `<button type="button" class="search-box batch-recipe-row" data-route="recipe-search" aria-label="${escapeHtml(T(`更换食谱，当前为${recipe.zh}`, `Change recipe. Currently ${recipe.en}`))}">
    ${name}<span class="batch-recipe-change">${T("更换", "Change")}</span>
  </button>`;
}

function ingredientOptions() {
  const ingredients = new Map(RECIPE_DETAILS.flatMap((recipe) =>
    recipe.ingredients.map(([zh, en]) => [zh, en])));
  return [...ingredients].map(([zh, en]) => [zh, zh, en]);
}

function ingredientNameKey(name) {
  return name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}

function renderCustomIngredients() {
  if (!state.customIngredients.length) return "";
  const label = T("自定义食材", "Custom ingredients");
  const managing = state.managingIngredients;
  return `<div class="section-heading custom-ingredient-heading">
    <h3>${label}</h3>
    <button type="button" data-action="manage-ingredients" aria-expanded="${managing}" aria-controls="custom-ingredient-manager">${T(managing ? "完成" : "管理", managing ? "Done" : "Manage")}</button>
  </div>
  <div id="custom-ingredient-manager" ${managing ? "" : "hidden"}>
    <ul class="custom-ingredient-list" aria-label="${label}">
      ${state.customIngredients.map((name) => {
        const safeName = escapeHtml(name);
        return name === state.editingIngredient
          ? `<li><form id="ingredient-edit-form" class="field ingredient-edit-row">
              <input name="ingredient" type="text" maxlength="80" autocomplete="off" required value="${safeName}" aria-label="${T("编辑食材名称", "Edit ingredient name")}" />
              <button type="submit" class="text-button">${T("保存", "Save")}</button>
              <button type="button" class="text-button" data-action="edit-ingredient">${T("取消", "Cancel")}</button>
            </form></li>`
          : `<li class="ingredient-edit-row">
              <span>${safeName}</span>
              <button type="button" class="text-button" data-action="edit-ingredient" data-value="${safeName}" aria-label="${escapeHtml(T(`编辑 ${name}`, `Edit ${name}`))}">${T("编辑", "Edit")}</button>
              <button type="button" class="text-button ingredient-delete" data-action="remove-ingredient" data-value="${safeName}" aria-label="${escapeHtml(T(`删除 ${name}`, `Delete ${name}`))}">${T("删除", "Delete")}</button>
            </li>`;
      }).join("")}
    </ul>
  </div>`;
}

function renderIngredientOptions() {
  const presets = ingredientOptions();
  const firstPreset = presets.find(([id]) => id === state.firstPresetIngredient);
  const custom = [...state.customIngredients].reverse().map((name) => [name, name, name]);
  const options = firstPreset
    ? [firstPreset, ...custom, ...presets.filter(([id]) => id !== firstPreset[0])]
    : [...custom, ...presets];
  return recipeFilterChips(options, "match-ingredient", (id) => state.ingredientSelection.has(id), T("可选食材", "Available ingredients"));
}

function updateIngredientMatches() {
  app.querySelector("[data-ingredient-options]").innerHTML = renderIngredientOptions();
  app.querySelector("[data-custom-ingredients]").innerHTML = renderCustomIngredients();
  app.querySelector("[data-ingredient-results]").innerHTML = ingredientMatchResults();
}

function ingredientMatchResults() {
  if (!state.ingredientSelection.size) return "";
  const matches = BATCH_RECIPE_SUGGESTIONS.map((_, index) => {
    const recipe = getRecipe(index);
    const missing = recipe.ingredients.filter(([zh]) => !state.ingredientSelection.has(zh));
    return { recipe, missing, matched: recipe.ingredients.length - missing.length };
  }).filter(({ matched }) => matched > 0)
    .sort((a, b) => a.missing.length - b.missing.length || b.matched - a.matched);
  return `<section class="section-block">${sectionHeading("匹配食谱", "Matching recipes")}
    ${matches.length ? `<div class="recipe-grid">${matches.map(({ recipe, missing }) => {
      const metaZh = missing.length ? `缺少 ${missing.map(([zh]) => zh).join("、")}` : "食材齐全";
      const metaEn = missing.length ? `Missing: ${missing.map(([, en]) => en).join(", ")}` : "All ingredients available";
      return recipeCard({ flavor: recipe.flavor, titleZh: recipe.zh, titleEn: recipe.en, metaZh, metaEn, recipeIndex: recipe.index });
    }).join("")}</div>` : `<p class="result-summary">${T("现有食谱没有匹配到这些食材。可以再添加几种试试。", "No recipes match these ingredients yet. Try adding another ingredient.")}</p>`}
  </section>`;
}

function renderIngredientMatch() {
  return mobilePage({
    titleZh: "按食材找食谱",
    titleEn: "Find by ingredient",
    back: "icecream",
    body: `<section class="section-block">
      ${sectionHeading("选择已有食材", "Select available ingredients")}
      <form id="ingredient-input-form" class="field ingredient-input-row">
        <input id="ingredient-input" name="ingredient" type="text" maxlength="80" autocomplete="off" required aria-label="${T("输入食材名称", "Enter an ingredient")}" placeholder="${T("输入食材名称", "Enter an ingredient")}" />
        <button type="submit" class="button primary">${T("添加", "Add")}</button>
      </form>
      <div class="custom-ingredient-options" data-custom-ingredients>${renderCustomIngredients()}</div>
      <div data-ingredient-options>${renderIngredientOptions()}</div>
    </section>
    <div data-ingredient-results aria-live="polite">${ingredientMatchResults()}</div>`,
  });
}

function renderMvpChooseRecipe() {
  const recipe = getRecipe(state.batchRecipeIndex);
  return mobilePage({
    ...MAKING_PAGE,
    pageClass: "make-flow-page make-recipe-page",
    back: "icecream",
    footerActions: button("下一步", "Next", "make-portion", "primary", true),
    body: `
      ${stepper(1, MAKING_STEPS.length, true)}
      ${makingRecipeRow(recipe)}
      <div class="section-block">
        <section class="make-allergen-notice" aria-labelledby="making-allergen-title">
          <h2 class="make-allergen-notice-heading" id="making-allergen-title"><span class="make-allergen-notice-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m10.3 4-7.8 13.5A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.5L13.7 4a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/></svg></span><span>${T("潜在过敏原", "Potential allergens")}</span></h2>
          <div class="make-allergen-notice-tags">${recipe.allergens.length ? recipeAllergenLabel(recipe).split(" · ").map((label) => `<span>${escapeHtml(label)}</span>`).join("") : `<p>${T("配方未列出常见过敏原", "No common allergens listed in this recipe")}</p>`}</div>
          <p class="make-allergen-notice-copy">${T("请核对所用食材的包装、配方和交叉接触提示，确认是否适合食用。", "Check ingredient labels, recipes and cross-contact warnings to determine suitability.")}</p>
        </section>
      </div>
      ${recipeMakingSteps()}`,
  });
}

function invalidCustomPortion() {
  return state.customMakingPortion && state.customPortionDraft !== null && !parseMakingPortion(state.customPortionDraft);
}

function makingPortionPicker() {
  return `<div class="section-block">
    ${sectionHeading("制作份量（一杯=500ml）", "Batch size (1 cup = 500 mL)")}
    <div class="portion-selector making-portion-selector" role="group" aria-label="${T("制作份量", "Batch size")}">
      ${MAKING_PORTIONS.map((value) => `<button type="button" class="${!state.customMakingPortion && state.makingPortion === value ? "is-selected" : ""}" data-action="making-portion" data-value="${value}" aria-pressed="${!state.customMakingPortion && state.makingPortion === value}">${value} mL</button>`).join("")}
      <button type="button" class="${state.customMakingPortion ? "is-selected" : ""}" data-action="making-portion" data-value="custom" aria-pressed="${state.customMakingPortion}" aria-expanded="${state.customMakingPortion}">${T("自定义", "Custom")}</button>
    </div>
    ${state.customMakingPortion ? `<div class="card field custom-making-portion">
      <label for="custom-making-portion-input">${T("自定义份量", "Custom batch size")}</label>
      <div class="custom-portion-input-row">
        <input id="custom-making-portion-input" type="text" inputmode="numeric" autocomplete="off" value="${escapeHtml(state.customPortionDraft ?? state.makingPortion)}" aria-describedby="custom-portion-unit custom-portion-error" aria-invalid="${invalidCustomPortion()}" />
        <span id="custom-portion-unit">mL</span>
      </div>
      <p id="custom-portion-error" class="custom-portion-error" aria-live="polite" ${invalidCustomPortion() ? "" : "hidden"}>${T("请输入大于 0 的整数毫升数。", "Enter a whole number of milliliters greater than 0.")}</p>
    </div>` : ""}
  </div>`;
}

function canReuseCupForMaking(status) {
  return ["available", "ready"].includes(status);
}

function makingCupPicker() {
  const ids = Object.keys(CUP_DEFINITIONS);
  const recommended = Math.ceil(Number(state.makingPortion) / 500);
  const selected = state.makingCupIds.length;
  const selection = T(`已选择 ${selected} 个杯子`, `${selected} ${selected === 1 ? "cup" : "cups"} selected`);
  const recommendation = selected < recommended ? T(` · 按 500 mL/杯估算，建议 ${recommended} 杯。可用其他容器分装，仍可确认冷冻。`, ` · About ${recommended} cups at 500 mL each. Other containers are fine. You can continue.`) : "";
  return `<div class="cup-selector">${ids.map((id) => {
    const cup = getCupProfile(id);
    const active = state.makingCupIds.includes(id);
    return `<button type="button" class="${active ? "is-selected" : ""}" data-action="making-cup" data-value="${id}" aria-pressed="${active}"><span class="cup-selector-dot" style="--cup-color:${cup.color}"></span><strong>${escapeHtml(cup.name)}</strong>${cupStatusPill(id)}</button>`;
  }).join("")}</div>${selected || recommendation ? `<p class="selection-note" aria-live="polite">${selection}${recommendation}</p>` : ""}`;
}

function renderMakePortion() {
  const recipe = getRecipe(state.batchRecipeIndex);
  return mobilePage({
    ...MAKING_PAGE, back: "make-recipe", pageClass: "make-flow-page",
    footerActions: `${button("上一步", "Previous", "make-recipe", "secondary")}${button("确认冷冻", "Confirm freezing", "", "primary", false, `data-action="confirm-freeze-batch" ${invalidCustomPortion() ? "disabled" : ""}`)}`,
    footerClass: "flow-actions",
    body: `${stepper(2, MAKING_STEPS.length, true)}
      ${makingPortionPicker()}
      <div class="section-block">${sectionHeading("食材用量", "Ingredients")}<div class="card card-pad" data-recipe-ingredients aria-live="polite">${recipeIngredientRows(getRecipeIngredients(state.makingPortion, recipe.index))}</div></div>
      <div class="section-block">${renderPrepGuide(recipe)}</div>
      <div class="section-block">${sectionHeading("关联杯子（选填）", "Link cups (optional)")}<div class="card card-pad" data-making-cup-picker>${makingCupPicker()}</div></div>`,
  });
}

function guideSectionHeading(titleZh, titleEn) {
  return `<summary class="section-heading"><span class="guide-section-title">${T(titleZh, titleEn)}</span><span class="tutorial-toggle"><b class="tutorial-expand">${T("展开", "Expand")}</b><b class="tutorial-collapse">${T("收起", "Collapse")}</b></span></summary>`;
}

function renderPrepGuide(recipe, { open = true } = {}) {
  const [prepare, fill, freeze] = recipeStepInstructions();
  const blend = recipe ? T(...recipe.prepSummary) : T("按本次食谱混合食材。", "Blend the ingredients according to the recipe used for this batch.");
  const fillLimit = T("按需要分装，每只杯都不得超过 MAX FILL 线。", "Divide the mixture as needed and keep each cup below its MAX FILL line.");
  const steps = [
    prepare,
    { ...fill, copy: [blend, fillLimit].join(T("", " ")) },
    {
      ...freeze,
      title: T("盖好杯盖，水平入冻", "Seal and freeze level"),
      copy: T("盖好储存杯盖，水平冷冻 24 小时。", "Secure the storage lid and freeze level for 24 hours."),
    },
  ];
  return `<details class="guide-disclosure" data-prep-guide${open ? " open" : ""}>
    ${guideSectionHeading("备料步骤", "Preparation steps")}
    ${recipeStepCards(steps)}
    <button type="button" class="tutorial-guide-link" data-action="open-support-guide" data-value="7">${T("查看完整设备教程", "View full device guide")}</button>
  </details>`;
}

function currentFreezeBatch() {
  if (state.selectedBatchId) {
    const selected = state.batches[state.selectedBatchId] || state.records.find((record) => record.id === state.selectedBatchId);
    if (selected) return selected;
  }
  const id = getCupRuntime(state.cup).batchId;
  return state.batches[id] || state.records.find(record => record.id === id);
}

function renderFreezeBatchSummary(batch, recipe) {
  const portion = batch.portion ? `${batch.portion} mL` : T("未记录", "Not recorded");
  const cups = batch.cupName || T("未关联杯子", "No cups linked");
  const ingredients = batch.ingredients?.length ? batch.ingredients
    : batch.portion ? getRecipeIngredients(batch.portion, recipe.index) : [];
  const details = [
    [T("食谱", "Recipe"), T(batch.recipeZh || recipe.zh, batch.recipeEn || recipe.en)],
    [T("制作份量", "Batch size"), portion],
    [T("关联杯子", "Linked cups"), cups],
  ];
  return `<section class="section-block">
    ${sectionHeading("本次制作", "Batch details")}
    <div class="card card-pad">
      ${details.map(([label, value]) => `<div class="ingredient-row batch-summary-row"><span>${label}</span><span>${escapeHtml(value)}</span></div>`).join("")}
    </div>
  </section>
  ${ingredients.length ? `<section class="section-block">${sectionHeading("食材用量", "Ingredients")}<div class="card card-pad">${recipeIngredientRows(ingredients)}</div></section>` : ""}`;
}

function renderMvpBatchStatus(batch = currentFreezeBatch(), historyView = false) {
  if (!batch) return renderers.icecream();
  const ready = batch.status === "ready";
  const freezing = batch.status === "freezing";
  const durationHours = Number.isFinite(batch.freezeDurationHours) ? batch.freezeDurationHours : DEFAULT_FREEZE_HOURS;
  const endTime = batch.freezeEndsAt ?? batch.endedAt;
  const recipeIndex = recordedRecipeIndex(batch);
  const batchRecipe = recipeIndex >= 0 ? getRecipe(recipeIndex) : null;
  const recipe = batchRecipe || getRecipe(state.batchRecipeIndex);
  return mobilePage({
    ...MAKING_PAGE,
    back: "icecream", pageClass: "make-flow-page freeze-status-page",
    footerClass: "flow-actions",
    footerActions: historyView ? `${button("按此食谱再做一次","Make again","","primary",false,`data-action="remake-record" data-value="${escapeHtml(batch.id)}"`)}` : `${freezing ? button("取消冷冻","Cancel freezing","","secondary",false,'data-action="cancel-recipe"') : ""}${button("返回设备详情","Back to device","icecream","primary",!freezing)}`,
    body: `${stepper(2, MAKING_STEPS.length)}
      <section class="section-block">
        ${sectionHeading("冷冻进度", "Freezing progress")}
        <article class="card card-pad batch-freeze-status">
          ${freezing || ready ? `<div class="batch-timeline">
            <div>${T("冷冻开始时间","Freezing start")}<b>${formatCompactTime(batch.frozenAt)}</b></div>
            <div>${T("冷冻时长","Duration")}<b>${durationHours}${T(" 小时"," hours")}</b></div>
            <div>${freezing?T("预计冷冻结束时间","Expected end"):T("冷冻结束时间","Freezing end")}<b>${formatCompactTime(endTime)}</b></div>
          </div>` : ""}
          ${!freezing && !historyView ? `<h2 class="freeze-status-title">${T(ready ? "冷冻时间已到" : "尚未开始冷冻", ready ? "Freeze timer ended" : "Freezing has not started")}</h2>` : ""}
          ${ready && !historyView ? `<p class="freeze-status-program">${T("推荐机器程序", "Recommended program")} · <strong>${escapeHtml(batch.program || recipe.program)}</strong></p>
            <p class="readable-copy">${T("请先确认食材完全冻实，再到机器上操作。", "Check that the mixture is fully frozen before using the machine.")}</p>` : ""}
        </article>
      </section>
      ${freezing || ready ? `<div class="section-block freeze-guides">
        ${ready ? renderMachineGuideContent(batch) : ""}
        ${renderPrepGuide(batchRecipe, { open: false })}
      </div>` : ""}
      ${batch.recipeZh || batch.portion ? renderFreezeBatchSummary(batch, recipe) : ""}`,
  });
}

function renderMachineGuideContent(batch) {
  const program = escapeHtml(batch.program || getRecipe(batch.recipeIndex ?? state.batchRecipeIndex).program);
  const steps = [
    {
      title: T("取出并检查冻实情况", "Remove the cup and check it is fully frozen"),
      copy: T("杯体保持水平，移除储存杯盖。", "Keep the cup level and remove the storage lid."),
      badge: statusPill("人工核对", "Manual check", "info"),
      visual: `<div class="recipe-step-image machine-guide-visual" aria-hidden="true">
        <div class="machine-guide-diagram">
          <span class="guide-cup-lid"></span>
          <span class="guide-cup-body"></span>
          <span class="guide-check-mark">✓</span>
        </div>
      </div>`,
    },
    {
      title: T("安装杯盖、刀轴与搅拌刀", "Fit lid, spindle, and paddle"),
      copy: T("按机器说明依次装入，并确认锁定到位。", "Fit each part in order and confirm it is locked."),
      visual: `<div class="recipe-step-image machine-guide-visual" aria-hidden="true">
        <div class="machine-guide-diagram">
          <span class="guide-assembly-lid"></span>
          <span class="guide-assembly-spindle"></span>
          <span class="guide-assembly-paddle"></span>
          <span class="guide-motion-arrow">↓</span>
        </div>
      </div>`,
    },
    {
      title: T("在面板选择程序并启动", "Select the program and start"),
      copy: program,
      badge: statusPill("机器按键启动", "Press machine button", "success"),
      visual: `<div class="recipe-step-image machine-guide-visual" aria-hidden="true">
        <div class="machine-guide-diagram">
          <span class="guide-panel-screen"><b>${program}</b><i></i></span>
          <span class="guide-start-mark">▶</span>
        </div>
      </div>`,
    },
  ];
  return `<details class="guide-disclosure" open>
    ${guideSectionHeading("上机指引", "Machine guide")}
    ${recipeStepCards(steps)}
    <div class="machine-guide-footer">
      <p class="readable-copy">${T("确认安装到位后，请在机器面板按键启动。", "Confirm assembly, then start using the controls on the machine.")}</p>
      <button type="button" class="tutorial-guide-link" data-action="open-support-guide" data-value="7">${T("查看完整设备教程", "View full device guide")}</button>
    </div>
  </details>`;
}

function groupedRecordHistory(records, counts, fewestFirst) {
  const groups = new Map();
  for (const record of records) {
    const key = record.recipeIndex;
    const group = groups.get(key) || [];
    group.push(record);
    groups.set(key, group);
  }
  return [...groups.entries()]
    .sort(([keyA, listA], [keyB, listB]) => {
      const difference = (counts.get(keyA) || 0) - (counts.get(keyB) || 0);
      return (fewestFirst ? difference : -difference) || recordMakingTime(listB[0]) - recordMakingTime(listA[0]);
    })
    .map(([key, list]) => {
      const recent = list[0];
      const name = T(recent.recipeZh, recent.recipeEn) || T("未命名食谱", "Unnamed recipe");
      const count = counts.get(key);
      const recentTime = `${T("最近冷冻结束：", "Last freeze ended: ")}${formatCompactTime(recent.endedAt)}`;
      const groupKey = escapeHtml(String(key));
      return `<details class="card record-recipe-group" data-record-recipe-group="${groupKey}" ${state.expandedRecordRecipes.has(String(key)) ? "open" : ""}>
        <summary class="record-recipe-heading">
          ${recordThumbnail(recent)}
          <span class="record-history-copy"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(recentTime)}</small></span>
          <span class="mini-badge">${T(`已制作 ${count} 次`, `Made ${count} times`)}</span>
          <span class="chevron" aria-hidden="true">›</span>
        </summary>
        <div class="record-recipe-entries">
          <p class="record-recipe-time-label">${T("冷冻开始时间", "Freezing start time")}</p>
          ${list.map((record) => `<button type="button" class="record-recipe-entry" data-route="record-detail" data-record-id="${escapeHtml(record.id)}">
            <span class="record-history-copy"><strong><time title="${escapeHtml(formatCompactTime(record.frozenAt))}">${escapeHtml(formatCompactTime(record.frozenAt))}</time></strong><small>${escapeHtml(recordCupName(record))}</small></span>
            <span class="chevron" aria-hidden="true">›</span>
          </button>`).join("")}
        </div>
      </details>`;
    }).join("");
}

function renderRecords() {
  const byRecipe = state.recordHistoryView === "recipe";
  const oldestFirst = !byRecipe && state.recordHistoryOrder === "oldest";
  const fewestFirst = state.recordRecipeOrder === "fewest";
  const ascending = byRecipe ? fewestFirst : oldestFirst;
  const sortLabel = byRecipe
    ? ascending ? T("次数升序", "Count ascending") : T("次数降序", "Count descending")
    : T("时间排序", "Sort by time");
  const sortDirection = byRecipe
    ? ascending ? T("从少到多", "fewest to most") : T("从多到少", "most to fewest")
    : ascending ? T("最早优先", "Oldest first") : T("最新优先", "Newest first");
  const reverseOrder = byRecipe
    ? ascending ? T("点击切换为降序。", "Switch to descending.") : T("点击切换为升序。", "Switch to ascending.")
    : ascending ? T("点击切换为最新优先。", "Switch to newest first.") : T("点击切换为最早优先。", "Switch to oldest first.");
  const records = visibleMakingHistory().sort((a, b) => {
    const timeA = recordMakingTime(a);
    const timeB = recordMakingTime(b);
    if (!timeA || !timeB) return Number(!timeA) - Number(!timeB);
    return oldestFirst ? timeA - timeB : timeB - timeA;
  });
  const counts = preparedRecipeCounts(records);
  const content = byRecipe ? groupedRecordHistory(records, counts, fewestFirst) : records.map((record) => recordListCard(record, counts)).join("");
  const empty = `<div class="card empty-state"><h3>${byRecipe ? T("还没有制作过的食谱", "No recipes made yet") : T("还没有制作记录", "No making records yet")}</h3><p>${T("按食谱制作并完成冷冻后，记录会显示在这里。", "Recipe batches appear here after freezing.")}</p></div>`;
  return mobilePage({
    pageClass: "icecream-overview records-page",
    titleZh: "制作记录", titleEn: "Making records", back: "icecream",
    body: `
      <dl class="card record-history-totals" aria-label="${T("制作汇总", "Making summary")}">
        <div><dt>${T("累计制作", "Total batches made")}</dt><dd>${records.length}<span>${T("次", "")}</span></dd></div>
        <div><dt>${T("制作过的食谱", "Recipes made")}</dt><dd>${counts.size}<span>${T("种", "")}</span></dd></div>
      </dl>
      <p class="result-summary">${T("食谱冷冻到时，每批计 1 次。同批多杯不重复计次，冷冻计时不计入。", "Each recipe batch counts once when freezing time ends, even across multiple cups. Manual timers are excluded.")}</p>
      <div class="portion-selector record-history-views" role="group" aria-label="${T("制作记录视图", "Making record view")}">
        ${[["time", "按时间", "By time"], ["recipe", "按食谱", "By recipe"]].map(([id, zh, en]) => {
          const selected = state.recordHistoryView === id;
          return `<button type="button" class="${selected ? "is-selected" : ""}" data-action="record-history-view" data-value="${id}" aria-pressed="${selected}">${T(zh, en)}</button>`;
        }).join("")}
      </div>
      <div class="record-history-sort">
        <button type="button" class="chip" data-action="record-history-order" aria-label="${T(`${sortLabel}，${sortDirection}。${reverseOrder}`, `${sortLabel}, ${sortDirection}. ${reverseOrder}`)}">
          ${sortDirection}
          <span class="record-order-arrows" aria-hidden="true">
            <span class="${ascending ? "is-active" : ""}">↑</span>
            <span class="${ascending ? "" : "is-active"}">↓</span>
          </span>
        </button>
      </div>
      <div class="stack">${content || empty}</div>`,
  });
}

function renderRecordDetail() {
  const running=runningTimer(state.recordId)
  if(running)return renderCupTimer(running)
  const timer=preview.manual.find(r=>r.id===state.recordId);if(timer)return timerDetail(timer);
  const history = visibleMakingHistory();
  const record = state.recordId ? history.find((item) => item.id === state.recordId) : history[0];
  if (!record) return mobilePage({titleZh: "制作记录详情", titleEn: "Record details", back: "records", body: `<div class="empty-state card">${T("暂无制作记录", "No making records")}</div>`});

  return renderMvpBatchStatus(record, true);
}

const SUPPORT_GUIDES = [
    ["parts", "开箱与检查", "Unbox & inspect", "确认主机、杯子与配件齐全", "Check the unit, cups, and accessories", "M4 7l8-4 8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4M12 11v10"],
    ["parts", "认识机器部件", "Know the parts", "了解杯盖、刀轴与搅拌刀", "Identify the lid, spindle, and paddle", "M5 4h14v5H5zM12 9v8M7 17h10v4H7z"],
    ["recipe-detail", "准备食材", "Prepare ingredients", "按食谱和份量准备混合食材", "Measure and blend your recipe ingredients", "M4 10h16c-1 7-4 10-8 10S5 17 4 10Zm11-7-4 11"],
    ["programs", "装杯与冷冻", "Fill & freeze", "低于 MAX FILL 线，水平冷冻 24 小时", "Stay below MAX FILL; freeze level for 24h", "M6 5h12l-1 16H7L6 5Zm-1-2h14M7 10h10M12 12v6M9 15h6"],
    ["install", "安装与锁定", "Assemble & lock", "按顺序安装，确认所有部件到位", "Fit each part and confirm it is locked", "M5 8h14v13H5zM8 8V5a4 4 0 0 1 8 0v3M9 15l2 2 4-4"],
    ["programs", "首次制作", "First batch", "选择对应程序，在机器面板启动", "Choose a program and start on the machine", "M4 3h16v18H4zM8 7h8M9 12l6 3-6 3v-6Z"],
    ["faq", "常见问题与排查", "Questions & troubleshooting", "根据遇到的现象查找解决方法", "Find guidance for the issue you see", "M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"],
    ["install", "查看完整使用指引", "Continue with full guide", "查看安装、操作与设备说明", "View assembly, operation, and device details", "M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"],
  ];
let supportGuideIndex = 0;
let supportAiOrigin = "support";
const supportMessages = [];

const SUPPORT_GUIDE_CONTENT = [
  ["核对主机、搅拌杯、储存杯盖、搅拌杯盖、刀轴与搅拌刀，检查外观与包装内配件。", "Check the unit, pint cup, storage lid, processing lid, spindle, and paddle for completeness and visible damage.", "发现缺件或损伤时不要使用，请准备购买凭证联系客服。", "Do not use missing or damaged parts. Have your order and proof of purchase ready for support."],
  ["对照示意认识主机、杯体、储存杯盖、搅拌杯盖、刀轴与搅拌刀，安装前逐一核对。", "Identify the unit, cup, storage lid, processing lid, spindle, and paddle before assembly.", "储存杯盖用于冷冻与储存，制作时使用对应的搅拌杯盖；请勿混用。", "Use the storage lid for freezing and storage and the processing lid for making. Do not interchange them."],
  ["选择食谱与制作份量，按页面换算后的用量准备食材，并将食材混合均匀。", "Choose a recipe and portion, measure the calculated ingredients, and blend evenly.", "制作前核对页面提示的潜在过敏原、实际食材包装与交叉接触信息。", "Check the potential allergen notice, actual ingredient labels, and cross-contact information before preparing."],
  ["将混合食材倒入杯中，不超过 MAX FILL 线；盖好储存杯盖，水平放入冷冻室 24 小时。", "Fill below MAX FILL, secure the storage lid, and freeze level for 24 hours.", "达到预计冷冻时长后仍需人工确认完全冻实；倾斜冷冻的混合物请按说明书处理。", "Confirm the mixture is fully frozen even after the estimated time. Follow the manual for mixtures frozen at an angle."],
  ["检查部件清洁完好，将搅拌刀和刀轴安装到搅拌杯盖，装入冷冻杯，锁紧杯盖后装入主机。", "Check the parts, fit the paddle and spindle to the processing lid, insert the frozen cup, lock the lid, and fit the assembly to the unit.", "确认所有部件安装到位后再启动。安装时保持机器停止，勿接触运动部件。", "Confirm all parts are seated before starting. Keep the unit stopped during assembly and avoid moving parts."],
  ["按食谱选择机器程序与对应份量，确认安装正确后在实体机器面板按键启动。", "Select the recipe program and portion and start using the machine's physical controls after verifying assembly.", "上机前确认食材完全冻实。仅食谱冷冻到时生成记录，冷冻计时不计次。", "Check that the mixture is frozen solid. Only recipe timers create history."],
  ["机器无法启动时，先停止操作并核对杯盖、外碗与机头是否安装到位，再按说明书排查。", "If the unit will not start, stop and check the lid, outer bowl, and head against the manual.", "如有冒烟、异味、异常过热或部件损伤，请停止使用、断电并联系售后。", "For smoke, unusual odor, overheating, or damaged parts, stop use, unplug, and contact support."],
];

function renderSupport() {
  const guides = SUPPORT_GUIDES;
  return mobilePage({
    titleZh: "设备助手", titleEn: "Device assistant", back: "icecream",
    pageClass: "support-directory-page",
    right: `<button type="button" class="icon-button" style="justify-self:end" data-action="close-assistant" aria-label="${T('关闭设备助手','Close device assistant')}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>`,
    body: `<section class="support-directory-intro"><p>${T("轻松使用你的", "Get the most from")}</p><h2>${T("冰淇淋机 IM01", "Ice cream maker IM01")}</h2></section>
      <nav class="support-directory-list" aria-label="${T("设备使用指引", "Device guides")}">${guides.map(([target, zh, en, descZh, descEn, path], index) => `<button type="button" class="support-directory-item" data-action="open-support-guide" data-value="${index}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg><span><strong>${T(zh, en)}</strong><small>${T(descZh, descEn)}</small></span><span class="chevron" aria-hidden="true">›</span></button>`).join("")}</nav>
      <div class="sticky-actions support-directory-contact">${button("✧ Ask CozyAI", "✧ Ask CozyAI", "", "secondary", true, 'data-action="open-support-ai"')}</div>`,
  });
}

function renderSupportGuide() {
  if(supportGuideIndex===-1)supportGuideIndex=5; // Restore older manual guide sessions.
  const guide = SUPPORT_GUIDES[supportGuideIndex];
  const fullGuide = supportGuideIndex === SUPPORT_GUIDES.length - 1;
  const content = fullGuide ? SUPPORT_GUIDE_CONTENT : [SUPPORT_GUIDE_CONTENT[supportGuideIndex]];
  return mobilePage({
    titleZh: "冰淇淋机 IM01", titleEn: "Ice cream maker IM01", back: "support", pageClass: "support-guide-page",
    right: `<button type="button" class="icon-button support-ai-icon" data-action="open-support-ai" aria-label="Ask CozyAI"><img src="../../assets/figma/cozy-ai-mascot.png" alt=""/></button>`,
    body: `<div class="support-guide-heading"><p>${fullGuide ? T("使用指引", "User guide") : T(`第 ${supportGuideIndex + 1} 步`, `Step ${supportGuideIndex + 1}`)}</p><h2>${T(guide[1], guide[2])}</h2></div>
      <div class="support-guide-hero">${machineArt()}<span class="support-media-sound" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4Zm12-1c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/></svg></span><span class="support-media-expand" aria-hidden="true">⛶</span><span class="support-media-play" aria-hidden="true">▶</span><span class="support-media-caption">${T("操作视频 · 待提供素材", "How-to video · Asset pending")}</span></div>
      <article class="card support-guide-content"><p class="support-guide-description">${T(guide[3], guide[4])}</p>${content.map(([howZh, howEn, watchZh, watchEn], index) => `${fullGuide ? `<h3>${T(SUPPORT_GUIDES[index][1], SUPPORT_GUIDES[index][2])}</h3>` : ""}<details open><summary><span class="support-detail-symbol" aria-hidden="true">?</span>${T("如何操作", "How to do it")}<span class="support-detail-chevron" aria-hidden="true">⌃</span></summary><div class="support-guide-illustration">${machineArt()}</div><p>${T(howZh, howEn)}</p></details><details open><summary><span class="support-detail-symbol" aria-hidden="true">!</span>${T("注意事项", "What to watch out for")}<span class="support-detail-chevron" aria-hidden="true">⌃</span></summary><p>${T(watchZh, watchEn)}</p></details>`).join("")}</article>`,
  });
}

function sendSupportQuestion(suggestedQuestion = "") {
  const question = suggestedQuestion || app.querySelector("#support-question")?.value.trim();
  if (!question) return;
  const topic = /冻|freez|24/i.test(question) ? 3 : /安装|assemble|lid|杯盖/i.test(question) ? 4 : /程序|program|启动/i.test(question) ? 5 : /过敏|食材|ingredient|allerg/i.test(question) ? 2 : 6;
  supportMessages.push({ question: question.slice(0, 500), topic });
  render();
  app.querySelector(".mobile-scroll")?.scrollTo(0, app.querySelector(".mobile-scroll").scrollHeight);
}

function renderSupportAI() {
  return mobilePage({
    titleZh: "CozyAI", titleEn: "CozyAI", back: supportAiOrigin, pageClass: `support-ai-page${supportMessages.length ? " has-messages" : ""}`,
    body: `<div class="support-ai-welcome"><img src="../../assets/figma/cozy-ai-mascot.png" alt="CozyAI"/><h2>${T("关于你的 Momcozy IM01，<br/>有什么可以帮你？", "How can I help with your<br/>Momcozy IM01 ?")}</h2></div>
      <div class="support-chat-messages" aria-live="polite">${supportMessages.map(({question, topic}) => `<p class="support-chat-question">${escapeHtml(question)}</p><div class="support-chat-answer"><strong>✧ CozyAI</strong><p>${T(SUPPORT_GUIDE_CONTENT[topic][0], SUPPORT_GUIDE_CONTENT[topic][1])}</p><p>${T(SUPPORT_GUIDE_CONTENT[topic][2], SUPPORT_GUIDE_CONTENT[topic][3])}</p><button type="button" class="chip" data-action="open-support-guide" data-value="${topic}">${T("查看操作指引", "View guide")} ›</button></div>`).join("")}</div>
      ${supportMessages.length ? "" : `<div class="support-ai-suggestions">${[["如何确认食材已经完全冻实？", "How do I know the mixture is fully frozen?"], ["如果冰淇淋口感不够顺滑，应该怎么处理？", "What if the ice cream doesn't feel smooth enough?"], ["机器无法启动。", "The machine won't start."]].map(([zh, en]) => `<button type="button" data-action="support-suggestion" data-value="${escapeHtml(T(zh, en))}">${T(zh, en)}</button>`).join("")}</div>`}
      <div class="sticky-actions support-ai-bottom"><div class="support-chat-composer"><button type="button" class="support-chat-add" data-action="support-input-focus" aria-label="${T("添加问题", "Add a question")}">＋</button><label for="support-question">${T("输入你的问题", "Ask a question")}</label><input id="support-question" type="text" maxlength="500" placeholder="${T("询问关于你的 Momcozy IM01", "Ask about your Momcozy IM01")}"/><button type="button" class="support-chat-send" data-action="send-support-question" aria-label="${T("发送", "Send")}">↑</button></div><p class="support-ai-disclaimer">${T("AI 生成内容，不构成专业建议", "AI-generated, not professional advice")}</p></div>`,
  });
}

function renderParts() {
  return mobilePage({
    titleZh: "部件识别",
    titleEn: "Parts guide",
    back: "support",
    body: `
      <div class="part-diagram">${machineArt()}<span class="part-label one">${T("主机与机头", "Main unit & head")}</span><span class="part-label two">${T("搅拌杯盖", "Processing lid")}</span><span class="part-label three">${T("搅拌杯", "Pint cup")}</span><span class="part-label four">${T("刀轴与搅拌刀", "Spindle & paddle")}</span></div>
      <div class="card card-pad stack compact">
        ${listRow("主机", "Main unit", "包含面板、机头和驱动结构", "Includes panel, head, and drive system", "", "01")}
        ${listRow("搅拌杯与密封杯盖", "Pint cup & storage lid", "用于装料、预冻和储存", "For filling, pre-freezing, and storage", "", "02")}
        ${listRow("搅拌杯盖", "Processing lid", "制作时固定杯体与刀轴", "Secures the cup and spindle during processing", "", "03")}
        ${listRow("刀轴与搅拌刀", "Spindle & paddle", "制作前检查有无损伤和残留", "Inspect for damage and residue before use", "", "04")}
        ${listRow("清洁配件", "Cleaning accessories", "仅按说明书指定用途使用", "Use only as described in the manual", "", "05")}
      </div>
      <div class="alert danger section-block"><strong>${T("损伤部件不要继续使用", "Do not use damaged parts")}</strong>${T("如果发现裂纹、缺口、金属或塑料碎屑，请停止使用并联系售后。", "Stop using the product and contact service if you find cracks, chips, or metal/plastic fragments.")}</div>`,
  });
}

function renderInstall() {
  return mobilePage({
    titleZh: "安装教程",
    titleEn: "Assembly tutorial",
    back: "support",
    body: `
      ${pageIntro("开始前", "Before starting", "按 5 步完成安装", "Assemble in five steps", "每一步都需要在机器本体旁人工确认。", "Confirm every step manually beside the machine.")}
      <div class="timeline">
        <div class="timeline-row"><h3>01 · ${T("检查刀轴与搅拌刀", "Inspect spindle and paddle")}</h3><p>${T("确认清洁、干燥、无裂纹或变形。", "Confirm they are clean, dry, and free from cracks or deformation.")}</p></div>
        <div class="timeline-row"><h3>02 · ${T("将搅拌刀装入杯盖", "Fit the paddle into the lid")}</h3><p>${T("确认刀轴卡入指定位置。", "Make sure the spindle seats in the intended position.")}</p></div>
        <div class="timeline-row"><h3>03 · ${T("把冷冻杯放入外碗", "Place the frozen cup in the outer bowl")}</h3><p>${T("确认是本次备料使用的杯子，并将杯底放平。", "Check that it is the cup you used for this batch and set it level.")}</p></div>
        <div class="timeline-row"><h3>04 · ${T("锁紧搅拌杯盖", "Lock the processing lid")}</h3><p>${T("沿标识方向旋转至完全到位。", "Rotate in the marked direction until fully locked.")}</p></div>
        <div class="timeline-row"><h3>05 · ${T("推入主机并锁定机头", "Insert the bowl and lock the head")}</h3><p>${T("确认结构到位后再选择程序。", "Confirm the assembly is secure before selecting a program.")}</p></div>
      </div>
      <div class="button-row">${button("查看部件名称", "Review parts", "parts", "secondary", true)}${button("进入程序指引", "Go to program guide", "programs", "primary", true)}</div>`,
  });
}

function renderPrograms() {
  const programs = [
    ["ICE CREAM", "经典奶基或酸奶基配方", "Classic dairy or yogurt-based recipes"],
    ["LITE ICE CREAM", "低糖或轻盈配方，按食谱使用", "Lighter recipes; use when specified"],
    ["SORBET", "水果为主的雪葩配方", "Fruit-forward sorbet recipes"],
    ["GELATO", "更浓郁细腻的意式配方", "Denser gelato-style recipes"],
    ["FROZEN YOGURT", "酸奶为主的冷冻甜品", "Yogurt-forward frozen desserts"],
    ["MILKSHAKE", "无需长时间预冻的奶昔类", "Milkshake recipes without long pre-freeze"],
    ["RE-SPIN", "仅在用户观察后主动选择再次搅拌", "Optional reprocessing chosen after your own observation"],
    ["MIX-IN", "完成基础制作后主动加入小颗粒配料", "Optional small mix-ins after the base program"],
  ];
  return mobilePage({
    titleZh: "程序说明",
    titleEn: "Program guide",
    back: "support",
    body: `
      ${pageIntro("机器面板", "Machine panel", "按食谱选择对应程序", "Choose the program shown in the recipe", "APP 只提供指导；程序选择和启动均在机器本体完成。", "The app provides guidance; choose and start the program on the machine.")}
      <div class="program-list">${programs.map(([name, zh, en]) => `<article class="card program-card"><strong>${name}</strong><span>${T(zh, en)}</span></article>`).join("")}</div>
      <div class="section-block">${sectionHeading("份量选择", "Portion buttons")}
        <div class="portion-selector"><button>50</button><button>100</button><button class="is-selected">250</button><button>500</button></div><p style="margin:8px 2px 0;color:var(--muted-foreground);font-size:9px;line-height:14px">${T("选择与食谱详情中记录的制作份量一致的按钮。", "Choose the same portion recorded in the recipe details.")}</p>
      </div>
      <div class="alert warning section-block"><strong>${T("不自动推荐 RE-SPIN / MIX-IN", "No automatic RE-SPIN / MIX-IN recommendation")}</strong>${T("请先观察实际成品，再根据说明书和个人需要主动选择。", "Observe the actual result first, then decide based on the manual and your needs.")}</div>`,
  });
}


function renderFaq() {
  const options = ["E01", "E02", "E03", "E04"];
  return mobilePage({
    titleZh: "问题与错误帮助",
    titleEn: "Issue & error help",
    back: "support",
    body: `
      ${pageIntro("由你选择机器显示", "Select what the machine shows", "机器面板显示了什么？", "What is shown on the machine panel?", "当前版本不会自动读取错误码，请按机器实际显示选择。", "This release does not read error codes automatically; choose what is actually shown.")}
      <div class="portion-selector">${options.map((code) => `<button type="button" class="${state.errorCode === code ? "is-selected" : ""}" data-action="error-code" data-value="${code}">${code}</button>`).join("")}</div>
      <article class="card card-pad section-block">
        <div class="row-between"><div><p class="eyebrow" style="color:var(--colors-brands-family-700)">${T("你选择的错误码", "Selected error code")}</p><h2 style="margin:6px 0 0;font:var(--type-weight-light) var(--type-heading-l-font-size)/var(--type-heading-l-line-height) var(--font-brand)">${state.errorCode}</h2></div>${statusPill("人工选择", "Selected by you", "info")}</div>
        <div class="section-block" style="margin-top:16px"><h3 style="margin:0;font-size:12px">${T("可能原因", "Possible cause")}</h3><p style="margin:5px 0 0;color:var(--muted-foreground);font-size:10px;line-height:16px">${T("外碗、杯盖或机头可能没有完全到位，安全结构尚未锁定。", "The outer bowl, lid, or machine head may not be fully seated and locked.")}</p></div>
      </article>
      <div class="section-block">${sectionHeading("处理步骤", "What to do")}
        <div class="timeline"><div class="timeline-row"><h3>${T("停止当前操作并关闭机器", "Stop and turn off the machine")}</h3><p>${T("等待运动部件完全停止。", "Wait for all moving parts to stop.")}</p></div><div class="timeline-row"><h3>${T("取出并重新安装", "Remove and reassemble")}</h3><p>${T("按安装教程重新检查杯盖、外碗和机头。", "Use the assembly tutorial to re-check the lid, outer bowl, and head.")}</p></div><div class="timeline-row"><h3>${T("再次尝试一次", "Try once more")}</h3><p>${T("如果错误持续，请停止使用并联系客服。", "If the error continues, stop using the product and contact support.")}</p></div></div>
      </div>
      <div class="button-row">${button("查看安装教程", "Assembly tutorial", "install", "secondary", true)}${button("联系客服", "Contact support", "contact", "primary", true)}</div>`,
  });
}

function renderRisk() {
  return mobilePage({
    titleZh: "停止使用提示",
    titleEn: "Stop-use guidance",
    back: "support",
    body: `
      <div class="alert danger" style="margin-top:6px;padding:18px"><strong style="font:var(--type-title-s-emphasis)">${T("出现以下情况，请立即停止使用", "Stop using the product immediately in these situations")}</strong>${T("关闭机器并断开电源，不要再次启动或自行拆修主机。", "Turn off and unplug the machine. Do not restart it or open the main unit yourself.")}</div>
      <div class="section-block">${sectionHeading("高风险情况", "High-risk situations")}
        <div class="card card-pad stack compact">
          ${listRow("冒烟或明显异味", "Smoke or strong odor", "立即断电并远离设备", "Unplug immediately and move away", "", statusPill("停止使用", "Stop use", "danger"))}
          ${listRow("异常过热", "Abnormal overheating", "不要触碰高温区域", "Do not touch hot surfaces", "", statusPill("停止使用", "Stop use", "danger"))}
          ${listRow("刀轴或搅拌刀损伤", "Spindle or paddle damage", "不要继续运行任何程序", "Do not run another program", "", statusPill("停止使用", "Stop use", "danger"))}
          ${listRow("金属或塑料碎屑", "Metal or plastic fragments", "丢弃受影响食物并保留部件", "Discard affected food and keep the part", "", statusPill("停止使用", "Stop use", "danger"))}
          ${listRow("主机进水或跌落", "Water ingress or drop", "断电后联系售后评估", "Unplug and contact service for assessment", "", statusPill("停止使用", "Stop use", "danger"))}
        </div>
      </div>
      <div class="section-block">${sectionHeading("联系客服前准备", "Before contacting support")}
        <div class="card card-pad stack compact">${listRow("产品型号", "Model", "IM01", "IM01", "", "")}${listRow("购买凭证", "Proof of purchase", "购买凭证或发票", "Receipt or invoice", "", "")}${listRow("问题照片", "Issue photos", "仅在确保安全后拍摄", "Take only when safe", "", "")}${listRow("发生时间与经过", "Time and sequence", "记录实际情况，不重新通电复现", "Record what happened; do not power on to reproduce", "", "")}</div>
      </div>
      <div class="sticky-actions">${button("联系人工客服", "Contact support", "contact", "danger", true)}</div>`,
  });
}

function renderContact() {
  return mobilePage({
    titleZh: "客服与售后",
    titleEn: "Support & service",
    back: "support",
    body: `
      ${pageIntro("冰淇淋机 IM01", "Ice cream maker IM01", "告诉我们遇到了什么问题", "Tell us what happened", "选择问题类型后，我们会带上型号和必要记录进入支持流程。", "Choose an issue type and the support flow will include the model and relevant records.")}
      <div class="quick-grid">
        <article class="card quick-card" tabindex="0"><span class="quick-label">USE</span><h3>${T("使用咨询", "How-to question")}</h3><p>${T("安装、程序、食谱或清洁", "Assembly, programs, recipes, cleaning")}</p></article>
        <article class="card quick-card" tabindex="0"><span class="quick-label">ERR</span><h3>${T("错误与故障", "Error or fault")}</h3><p>${T("错误码、无法启动或异常", "Error codes, no start, abnormal behavior")}</p></article>
        <article class="card quick-card" tabindex="0"><span class="quick-label">PART</span><h3>${T("部件与配件", "Parts & accessories")}</h3><p>${T("损坏、缺失或适配问题", "Damage, missing parts, compatibility")}</p></article>
        <article class="card quick-card" tabindex="0"><span class="quick-label">ORDER</span><h3>${T("产品售后", "Product support")}</h3><p>${T("退换和保修", "Returns and warranty")}</p></article>
      </div>
      <div class="section-block">${sectionHeading("自动带入的信息", "Information included")}
        <div class="card card-pad stack compact">${listRow("产品", "Product", "冰淇淋机 IM01", "Ice cream maker IM01", "", "")}${listRow("最近制作记录", "Recent making record", "仅在你确认后分享", "Shared only after your confirmation", "", T("未授权", "Not shared"))}${listRow("设备日志", "Device logs", "V1.0 不连接设备，无自动日志", "V1.0 is not connected; no automatic logs", "", T("无", "None"))}</div>
      </div>
      <div class="alert info section-block"><strong>${T("隐私提示", "Privacy note")}</strong>${T("发送前可查看并移除食谱、成员或照片信息。", "Review and remove recipe, member, or photo information before sending.")}</div>
      <div class="sticky-actions"><div class="button-row">${button("查看 FAQ", "View FAQ", "faq", "secondary", true)}${button("开始在线咨询", "Start chat support", "", "primary", true, `data-action="show-toast" data-message-zh="已创建客服咨询草稿" data-message-en="Support draft created"`)}</div></div>`,
  });
}

function renderComments() {
  return mobilePage({
    titleZh: "食谱评论",
    titleEn: "Recipe comments",
    captionZh: "草莓酸奶冰淇淋 · 186 条",
    captionEn: "Strawberry yogurt ice cream · 186",
    back: "community",
    right: `<button class="icon-button textual" type="button" data-action="show-toast" data-message-zh="评论排序已打开" data-message-en="Comment sorting opened">${T("排序", "Sort")}</button>`,
    body: `
      <article class="card card-pad"><div class="row-between"><div><h3 style="margin:0;font:var(--type-title-s-emphasis)">${T("食谱评分", "Recipe rating")}</h3><p style="margin:4px 0 0;color:var(--muted-foreground);font:var(--type-body-s-regular)">4.9 · 124 ${T("人评分", "ratings")}</p></div><strong style="font:var(--type-weight-regular) var(--type-heading-xl-font-size)/var(--type-heading-xl-line-height) var(--font-brand)">4.9</strong></div><div class="progress-track" style="margin-top:12px"><div class="progress-fill" style="width:92%"></div></div></article>
      <div class="section-block">${sectionHeading("写下你的体验", "Share your experience")}
        <div class="card card-pad"><div class="rating">${[1, 2, 3, 4, 5].map((value) => `<button type="button" class="${value <= state.rating ? "is-selected" : ""}" data-action="rating" data-value="${value}">${value}</button>`).join("")}</div><textarea aria-label="${T("评论内容", "Comment")}" placeholder="${T("口感、配方调整或制作心得…", "Texture, adjustments, or making notes…")}" style="width:100%;min-height:70px;margin-top:10px;padding:10px;border:.5px solid var(--border);border-radius:12px;color:var(--foreground);background:var(--background)"></textarea>${button("发布评论", "Post comment", "", "primary", true, `style="margin-top:10px" data-action="show-toast" data-message-zh="评论已提交审核" data-message-en="Comment submitted for review"`)}</div>
      </div>
      <div class="section-block">${sectionHeading("最有帮助", "Most helpful")}
        <div class="stack">
          <article class="card comment-card"><div class="comment-head"><div><h3>${T("安安妈妈", "Anan's mom")}</h3><p>${T("5 分 · 2 天前", "5/5 · 2 days ago")}</p></div>${statusPill("已购买", "Verified", "success")}</div><p style="margin-top:10px;color:var(--foreground);font:var(--type-body-s-regular)">${T("按 250 mL 做很顺滑。我把香蕉减少到 60 g，甜度更适合宝宝。", "The 250 mL batch was smooth. I reduced banana to 60 g for a less-sweet baby-friendly result.")}</p><div class="recipe-meta"><button class="chip" data-action="show-toast" data-message-zh="已点赞" data-message-en="Liked">${T("有帮助 36", "Helpful 36")}</button><button class="chip" data-action="show-toast" data-message-zh="举报入口已打开" data-message-en="Report options opened">${T("举报", "Report")}</button></div></article>
          <article class="card comment-card"><div class="comment-head"><div><h3>${T("Momcozy 官方", "Momcozy official")}</h3><p>${T("官方回复 · 昨天", "Official reply · Yesterday")}</p></div>${statusPill("官方", "Official", "info")}</div><p style="margin-top:10px;color:var(--foreground);font:var(--type-body-s-regular)">${T("感谢分享。减少香蕉会降低自然甜度，也可能稍微改变稠度，请确保混合液仍低于 MAX FILL 线。", "Thanks for sharing. Less banana reduces natural sweetness and may slightly change consistency; keep the mixture below MAX FILL.")}</p></article>
        </div>
      </div>`,
  });
}

function renderShareResult() {
  return mobilePage({
    titleZh: "分享制作成果",
    titleEn: "Share your result",
    back: "remaining",
    body: `
      ${pageIntro("发布到社区", "Share to community", "把这次制作整理成一张成果卡", "Turn this batch into a result card", "发布前可以编辑文字，并选择是否显示成员与份量。", "Edit the text and choose whether to show the member and portion before posting.")}
      <article class="card" style="overflow:hidden"><div class="recipe-art berry" style="height:210px"></div><div class="card-pad"><p class="eyebrow" style="color:var(--colors-brands-family-700)">MADE WITH IM01</p><h2 style="margin:6px 0 0;font:var(--type-weight-light) var(--type-heading-l-font-size)/var(--type-heading-l-line-height) var(--font-brand)">${T("草莓酸奶冰淇淋", "Strawberry yogurt ice cream")}</h2><p style="margin:7px 0 0;color:var(--muted-foreground);font:var(--type-body-s-regular)">${T("第一次就做出了细腻口感，250 mL 很适合两个人分享。", "Smooth on the first try, and 250 mL was perfect for sharing.")}</p><div class="recipe-meta"><span class="mini-badge">250 mL</span><span class="mini-badge">ICE CREAM</span><span class="mini-badge">${T("已隐藏成员", "Member hidden")}</span></div></div></article>
      <div class="form-grid section-block"><div class="field"><label>${T("分享文字", "Caption")}</label><textarea>${T("第一次就做出了细腻口感，250 mL 很适合两个人分享。", "Smooth on the first try, and 250 mL was perfect for sharing.")}</textarea></div></div>
      <div class="card card-pad section-block stack compact">${listRow("显示制作份量", "Show portion", "250 mL", "250 mL", "", T("显示", "On"))}${listRow("显示食用成员", "Show member", "保护家庭成员隐私", "Protect household privacy", "", T("隐藏", "Off"))}${listRow("允许评论", "Allow comments", "发布后可随时关闭", "Can be disabled later", "", T("允许", "On"))}</div>
      <div class="sticky-actions">${button("发布到社区", "Post to community", "community", "primary", true, `data-action="show-toast" data-message-zh="成果已发布到社区" data-message-en="Result posted to community"`)}</div>`,
  });
}

function renderPrivateRecipe() {
  return mobilePage({
    titleZh: "私有食谱",
    titleEn: "Private recipes",
    captionZh: "V1.5 · 仅自己可见",
    captionEn: "V1.5 · Private",
    back: contextualBack("mine"),
    right: `<button class="icon-button textual" type="button" data-route="recipe-submit">${T("投稿", "Submit")}</button>`,
    body: `
      ${pageIntro("个人配方", "Personal recipes", "保留最适合你家的版本", "Keep the version that works for your household", "可以复制官方食谱、从历史批次生成，或创建自己的调整。", "Copy an official recipe, create one from a previous batch, or save your own adjustments.")}
      <div class="stack">
        <article class="card order-card" data-route-card="recipe-detail" tabindex="0"><div class="order-head"><div><h3>${T("Mia 的低甜草莓酸奶冰淇淋", "Mia's less-sweet strawberry yogurt ice cream")}</h3><p>${T("源自官方 v2.3 · 香蕉调整为 60 g", "From official v2.3 · Banana adjusted to 60 g")}</p></div>${statusPill("私有", "Private", "info")}</div><div class="recipe-meta"><span class="mini-badge">250 mL</span><span class="mini-badge">Mia</span><span class="mini-badge">${T("复做 3 次", "Made 3 times")}</span></div></article>
        <article class="card order-card" data-route-card="recipe-detail" tabindex="0"><div class="order-head"><div><h3>${T("周末芒果椰乳", "Weekend mango coconut")}</h3><p>${T("源自 9 月 7 日历史批次", "Created from the Sep 7 batch")}</p></div>${statusPill("私有", "Private", "info")}</div><div class="recipe-meta"><span class="mini-badge">500 mL</span><span class="mini-badge">${T("家庭", "Family")}</span></div></article>
      </div>
      <div class="section-block">${sectionHeading("创建方式", "Create a recipe")}
        <div class="quick-grid"><article class="card quick-card" data-route-card="records" tabindex="0"><span class="quick-label">HISTORY</span><h3>${T("从历史批次创建", "From a batch")}</h3><p>${T("保留真实做过的用量", "Keep amounts you actually used")}</p></article><article class="card quick-card" data-route-card="recipes" tabindex="0"><span class="quick-label">COPY</span><h3>${T("复制官方食谱", "Copy official recipe")}</h3><p>${T("在副本中进行个人调整", "Make changes in your own copy")}</p></article></div>
      </div>`,
  });
}

function renderRecipeSubmit() {
  return mobilePage({
    titleZh: "原创食谱投稿",
    titleEn: "Submit a recipe",
    captionZh: "V1.5",
    captionEn: "V1.5",
    back: "community",
    body: `
      ${pageIntro("社区内容生态", "Community content", "提交一个可复现的原创食谱", "Submit a reproducible original recipe", "平台会进行结构审核与试做验证，审核通过后才会公开。", "The platform reviews the structure and validates it in a test kitchen before publishing.")}
      <div class="form-grid">
        <div class="field"><label>${T("食谱名称", "Recipe name")}</label><input value="${T("燕麦香蕉可可冰淇淋", "Oat banana cocoa ice cream")}" /></div>
        <div class="field"><label>${T("食谱介绍", "Description")}</label><textarea>${T("不额外加糖，用熟香蕉提供自然甜味。", "No added sugar; ripe banana provides natural sweetness.")}</textarea></div>
        <div class="field"><label>${T("适用程序", "Program")}</label><select><option>ICE CREAM</option><option>LITE ICE CREAM</option><option>SORBET</option></select></div>
        <div class="field"><label>${T("基础份量", "Base portion")}</label><select><option>250 mL</option><option>100 mL</option><option>500 mL</option></select></div>
      </div>
      <div class="section-block">${sectionHeading("结构完整度", "Submission completeness")}
        <div class="card card-pad stack compact">${listRow("食材与精确用量", "Ingredients and exact amounts", "4 项已填写", "4 items completed", "", statusPill("完成", "Complete", "success"))}${listRow("备料与制作步骤", "Prep and making steps", "5 步已填写", "5 steps completed", "", statusPill("完成", "Complete", "success"))}${listRow("过敏原与适用人群", "Allergens and suitability", "含燕麦、可可来源说明", "Oat and cocoa source notes included", "", statusPill("需复核", "Review", "warning"))}${listRow("成品图片", "Result photos", "2 张已添加", "2 photos added", "", statusPill("完成", "Complete", "success"))}</div>
      </div>
      <div class="alert info section-block"><strong>${T("投稿不等于立即公开", "Submission is not immediate publication")}</strong>${T("平台会检查食品安全、步骤可复现性、程序匹配和图片真实性。", "The platform reviews food safety, reproducibility, program fit, and image authenticity.")}</div>
      <div class="sticky-actions">${button("提交审核", "Submit for review", "submit-status", "primary", true)}</div>`,
  });
}

function renderSubmitStatus() {
  return mobilePage({
    titleZh: "投稿审核状态",
    titleEn: "Submission status",
    back: "recipe-submit",
    body: `
      <article class="card card-pad"><div class="row-between"><div><p class="eyebrow" style="color:var(--colors-brands-family-700)">${T("燕麦香蕉可可冰淇淋", "Oat banana cocoa ice cream")}</p><h2 style="margin:6px 0 0;font:var(--type-weight-light) var(--type-heading-l-font-size)/var(--type-heading-l-line-height) var(--font-brand)">${T("正在结构审核", "Structure review in progress")}</h2></div>${statusPill("审核中", "In review", "info")}</div><p style="margin:12px 0 0;color:var(--muted-foreground);font:var(--type-body-s-regular)">${T("预计 2–3 个工作日完成首轮审核。", "The first review is estimated to take 2–3 business days.")}</p></article>
      <div class="section-block">${sectionHeading("审核流程", "Review process")}
        <div class="timeline"><div class="timeline-row"><h3>${T("已提交", "Submitted")}</h3><p>${T("今天 20:36 · 内容已锁定为投稿版本", "Today 8:36 PM · Submission version locked")}</p></div><div class="timeline-row"><h3>${T("结构与安全审核", "Structure & safety review")}</h3><p>${T("检查用量、过敏原、适用人群与步骤完整性。", "Reviewing amounts, allergens, suitability, and step completeness.")}</p></div><div class="timeline-row"><h3>${T("试做验证", "Test-kitchen validation")}</h3><p>${T("待结构审核通过后安排。", "Scheduled after structure approval.")}</p></div><div class="timeline-row"><h3>${T("发布或修改", "Publish or revise")}</h3><p>${T("通过后标注为社区验证食谱；如需修改会说明原因。", "Approved recipes are labeled community-tested; requested changes include reasons.")}</p></div></div>
      </div>
      <div class="alert info"><strong>${T("你仍可保留私有版本", "Your private version remains available")}</strong>${T("投稿副本和个人私有食谱相互独立，审核修改不会覆盖家庭使用版本。", "The submitted copy is separate from your private household version.")}</div>`,
  });
}

function renderMembers() {
  return mobilePage({titleZh: "家庭成员", titleEn: "Household members", back: "icecream-mine", body: `<p class="readable-copy">${T("管理食用成员与过敏原，用于制作前逐人核对。", "Manage household members and allergens for pre-batch review.")}</p><div class="stack">${state.memberProfiles.map((member) => `<article class="card choice-card" data-route-card="member-detail" data-member-id="${member.id}" tabindex="0"><span class="member-avatar">${escapeHtml(member.name.slice(0, 1))}</span><div><h3>${escapeHtml(member.name)}</h3><p>${T(`已记录 ${member.allergens.length} 项过敏原`, `${member.allergens.length} allergens recorded`)}</p></div><span class="chevron">›</span></article>`).join("")}</div><div class="sticky-actions">${button("添加家庭成员", "Add household member", "", "secondary", true, 'data-action="add-member"')}</div>`});
}

function renderMemberDetail() {
  const member = state.memberProfiles.find((profile) => profile.id === state.memberId) || {name: "", age: "2+", allergens: [], preference: ""};
  return mobilePage({titleZh: "成员饮食偏好", titleEn: "Member preferences", back: "members", body: `<div class="card card-pad form-grid"><div class="field"><label for="member-name">${T("姓名", "Name")}</label><input id="member-name" value="${escapeHtml(member.name)}" maxlength="24" /></div><div class="field"><label for="member-age">${T("年龄阶段", "Life stage")}</label><select id="member-age">${["0–6", "6–12", "12–24", "2+"].map((age) => `<option value="${age}" ${member.age === age ? "selected" : ""}>${age === "2+" ? T("2 岁以上", "2+ years") : age + T(" 个月", " months")}</option>`).join("")}</select></div></div><div class="section-block">${sectionHeading("已知过敏原", "Known allergens")}<div class="filter-options">${[["peanut", "花生", "Peanut"], ["dairy", "乳制品", "Dairy"], ["egg", "鸡蛋", "Egg"], ["soy", "大豆", "Soy"], ["oats", "燕麦", "Oats"]].map(([id, zh, en]) => `<label class="chip"><input type="checkbox" name="member-allergen" value="${id}" ${member.allergens.includes(id) ? "checked" : ""} /> ${T(zh, en)}</label>`).join("")}</div></div><div class="field section-block"><label for="member-preference">${T("饮食与口味偏好", "Diet and taste preferences")}</label><input id="member-preference" maxlength="120" value="${escapeHtml(member.preference)}" /></div><p class="readable-copy">${T("未勾选不代表确认无过敏风险，制作前仍需核对实际食材和包装。", "Unchecked items do not confirm an absence of allergy risk. Check actual ingredients and labels.")}</p><div class="sticky-actions">${button("保存成员偏好", "Save preferences", "", "primary", true, 'data-action="save-member"')}</div>`});
}

function renderPageMap() {
  const grouped = Object.keys(groups).map((group) => [group, routes.filter((item) => item.group === group)]).filter(([, items]) => items.length);
  return mobilePage({
    titleZh: "页面地图",
    titleEn: "Page map",
    back: "devices",
    body: `
      ${pageIntro("交付说明", "Delivery map", `${routes.length} 个页面与状态`, `${routes.length} screens and states`, "每项均对应功能框架节点；设置入口和设置页面全部排除。", "Every item maps to the functional framework; settings entry and settings screens are excluded.")}
      <div class="alert info"><strong>${T("版本边界", "Version boundary")}</strong>${T("V1.0–V1.5 页面均不连接设备；V2.0 的连接、实时状态、日志与 OTA 未作为当前页面能力设计。", "V1.0–V1.5 screens are not connected to the device. V2.0 connectivity, live status, logs, and OTA are not designed as current capabilities.")}</div>
      <div class="section-block">${grouped.map(([group, items]) => `<section class="map-section"><h3>${T(...groups[group])}</h3><div class="card card-pad">${items.map((item) => `<div class="map-item" data-route-card="${item.id}" tabindex="0"><span>${String(routes.indexOf(item) + 1).padStart(2, "0")}</span><strong>${T(item.zh, item.en)}</strong><span class="mini-badge">${item.version}</span></div>`).join("")}</div></section>`).join("")}</div>`,
  });
}

const renderers = {
  home: renderHome,
  devices: renderDevices,
  "devices-empty": renderDevicesEmpty,
  "device-product": renderDeviceProduct,
  "add-device": renderAddDevice,
  "add-icecream": renderAddIcecream,
  community: renderCommunity,
  mine: renderMine,
  icecream: renderIcecream,
  "icecream-mine": renderIcecreamMine,
  tasks: renderTasks,
  "freeze-tasks": renderFreezeTasks,
  "task-detail": renderTaskDetail,
  cups: renderCups,
  "cup-detail": renderCupDetail,
  "cup-edit": renderCupEdit,
  "cup-timer": renderCupTimer,
  recipes: renderRecipes,
  "recipe-category-results": renderRecipeCategoryResults,
  "recipe-results": renderRecipeResults,
  "recipe-search": renderRecipeSearch,
  "recipe-filter": renderRecipeFilter,
  "recipe-detail": renderRecipeDetail,
  favorites: renderFavorites,
  "prepared-recipes": renderPreparedRecipes,
  recent: renderRecent,
  "make-ingredients": renderIngredientMatch,
  "make-recipe": renderMvpChooseRecipe,
  "make-portion": renderMakePortion,
  "freeze-countdown": renderMvpBatchStatus,
  records: fullHistory,
  "record-detail": renderRecordDetail,
  support: renderSupport,
  "support-guide": renderSupportGuide,
  "support-ai": renderSupportAI,
  parts: () => { supportGuideIndex = 1; return renderSupportGuide(); },
  install: () => { supportGuideIndex = 4; return renderSupportGuide(); },
  programs: () => { supportGuideIndex = 5; return renderSupportGuide(); },
  faq: () => { supportGuideIndex = 6; return renderSupportGuide(); },
  risk: renderRisk,
  contact: renderContact,
  comments: renderComments,
  "share-result": renderShareResult,
  "private-recipe": renderPrivateRecipe,
  "recipe-submit": renderRecipeSubmit,
  "submit-status": renderSubmitStatus,

  "page-map": renderPageMap,
};

function currentRoute() {
  return routes.find((item) => item.id === state.route) || routes.find((item) => item.id === "devices");
}

function renderCatalog() {
  const versions = [["all", "全部", "All"], ["APP", "APP", "APP"], ["V1.0", "V1.0", "V1.0"], ["V1.1", "V1.1", "V1.1"], ["V1.5", "V1.5", "V1.5"]];
  versionFilter.innerHTML = versions.map(([value, zh, en]) => `<button type="button" class="filter-chip ${state.version === value ? "is-active" : ""}" data-action="version" data-value="${value}">${T(zh, en)}</button>`).join("");

  const query = state.search.trim().toLowerCase();
  catalogNav.innerHTML = Object.entries(groups).map(([group, label]) => {
    const items = routes.filter((item) => item.group === group).filter((item) => state.version === "all" || item.version === state.version).filter((item) => !query || `${item.zh} ${item.en} ${item.nodeZh} ${item.nodeEn}`.toLowerCase().includes(query));
    if (!items.length) return "";
    return `<section class="catalog-group"><div class="catalog-group-title"><span>${T(...label)}</span><span>${items.length}</span></div>${items.map((item) => `<button type="button" class="catalog-link ${item.id === state.route ? "is-active" : ""}" data-route="${item.id}"><span class="catalog-index">${String(routes.indexOf(item) + 1).padStart(2, "0")}</span><strong>${T(item.zh, item.en)}</strong><small>${item.version}</small></button>`).join("")}</section>`;
  }).join("");
}

function renderRouteMeta() {
  const item = currentRoute();
  document.querySelector("#route-group").textContent = T(...groups[item.group]);
  document.querySelector("#route-title").textContent = T(item.zh, item.en);
  document.querySelector("#route-node").textContent = T(item.nodeZh, item.nodeEn);
  document.querySelector("#route-version").textContent = item.version;
  document.querySelector("#route-index").textContent = `${String(routes.indexOf(item) + 1).padStart(2, "0")} / ${String(routes.length).padStart(2, "0")}`;
  document.querySelector("#route-note").textContent = T(item.noteZh, item.noteEn);
  document.title = `方案一 · 单入口 · ${T(item.zh, item.en)} · Momcozy IM01`;
  renderLogicPanel();
}

function renderLogicPanel() {
  const panel = document.querySelector("#logic-panel");
  const item = currentRoute();
  const cupStates = [
    ["空闲", "Available", "可创建新批次", "A new batch can be created"],
    ["备料中", "Preparing", "已确认食谱、份量和杯子，尚未入冻", "Recipe, portion, and cup confirmed; not frozen yet"],
    ["冷冻中", "Freezing", "用户确认入冻后开始倒计时，固定 24 小时", "Confirming freezing starts the countdown, fixed at 24 hours"],
  ];
  const cupTransitions = [
    ["食谱冷冻：到时自动释放，按批次归档，历史可查看指引。取消不计次。","Recipe: release and count once at expiry. Cancellations do not count."],
    ["冷冻计时：到时自动释放，不生成历史。","Manual: release at expiry without history."],
    ["使用中的杯子可以删除或替换，其他杯子继续计时。","Delete or replace an active cup without stopping other cups."],
  ];
  const detailedLogic = {
    icecream: [['方案一 · 单入口','Preview '+variant,[['默认最多显示 5 条，按冷冻状态查看完整记录。','Browse recent records and open the full history.'],['向下滚动至推荐食谱下方查看记录。点击顶部演示账号可切换账号。','Scroll past the recipes to see records.'],['冷冻计时无需选杯，计时结束后归档。','Manual timers do not require cups.']]]],
    cups: [
      ["列表与入口", "LIST AND ACTIONS", [["一张列表显示全部杯子及各自状态。", "One list shows all cups and their current statuses."], ["页面顶部提供添加、冷冻计时和购买入口。点杯子进入详情，可查看历史、编辑或删除。", "Add, manual timer, and purchase actions are at the top. Open a cup to view its history, edit it, or delete it."]]],
      ["杯子状态", "CUP STATES", cupStates.map(([zh, en, detailZh, detailEn]) => [`${zh}：${detailZh}`, `${en}: ${detailEn}`])],
      ["限制", "LIMITS", [["杯子资料页不能直接修改制作状态或历史。", "Cup profile editing cannot directly change batch state or history."]]],
    ],
    "cup-detail": [
      ["信息来源", "DATA SOURCES", [["杯子档案保存基础资料；制作任务提供当前状态；批次记录按关联杯子展示。", "Cup profiles store basic details, tasks provide the current state, and batches appear in the history of their linked cups."]]],
      ["动作规则", "ACTION RULES", [["当前状态决定入口：继续备料、查看倒计时或上机指引。", "Current state opens prep, countdown, or machine guidance."], ["杯子历史展示关联且已冷冻到时的批次。替换占用中的杯子前需要确认。", "Cup history shows linked batches whose freezer timer ended. Replacing a batch on an occupied cup requires confirmation."]]],
    ],
    "cup-edit": [
      ["允许修改", "EDITABLE", [["杯子名称、识别颜色。", "Cup name and identification color."]]],
      ["禁止修改", "NOT EDITABLE", [["当前制作状态、活动批次、制作历史。", "Current making state, active batch, and history."]]],
    ],
    tasks: [
      ["任务列表", "TASKS", [["仅显示计时中的任务，到时自动移出。", "Only active timers appear here."]]],
      ["任务来源", "TASK SOURCE", [["每个非空闲杯子的 cupRuntime 对应一个活动任务。", "Each non-available cupRuntime corresponds to one active task."]]],
    ],
    "task-detail": [
      ["批次快照", "BATCH SNAPSHOT", [["固定展示当前批次的食谱、份量、杯子和创建时间。", "Shows the current batch's recipe, portion, cup, and creation time."], ["下一步动作由杯子当前状态决定。", "The cup's current state determines the next action."]]],
      ["数据边界", "DATA BOUNDARY", [["时间和状态均为用户记录或推算，不读取机器日志。", "Timing and status are user-recorded or estimated; machine logs are not read."]]],
    ],
    "make-recipe": [
      ["选择食谱", "CHOOSE RECIPE", [["搜索入口与食谱中心一致，点击进入搜索页，查看详情后选择食谱并返回。", "Search works like the recipe center: open search, view details, then choose a recipe and return."], ["页面只提示食谱列出的潜在过敏原，不记录成员档案，也不判断是否适合个人。", "The page only shows listed potential allergens; it does not store member profiles or judge personal suitability."]]],
    ],
    "make-portion": [
      ["制作分量", "BATCH SIZE", [["默认 500 mL。点「自定义」时预填 2000 mL，修改后食材用量实时换算。", "Defaults to 500 mL. Custom starts at 2000 mL and updates ingredient amounts as you type."]]],
      ["确认冷冻", "CONFIRM FREEZING", [["杯子可选，所有份量支持多选，数量不匹配只提示。确认冷冻后立即计时。", "Cup linking is optional. Any batch can link several cups. A quantity mismatch is advisory. Confirming starts the timer."]]],
    ],
    "freeze-countdown": [
      ["倒计时", "COUNTDOWN", [["首屏显示冷冻开始时间和本批次倒计时。下方保留食谱、份量、关联杯子及食材用量，冷冻到时后也可查看。", "The first screen shows the freezing start time and batch countdown. The recipe, size, cups and ingredients remain below after the countdown ends."]]],
      ["系统通知", "NOTIFICATIONS", [["系统允许 Momcozy 发送通知时，每批到时自动提醒一次，同批多杯不重复。关闭系统通知不影响计时、杯子释放和制作记录。", "With Momcozy notifications allowed, each batch sends one reminder. Turning notifications off does not affect timers, cup availability or records."]]],
      ["冷冻到时", "FREEZER TIMER ENDED", [["到时后显示冷冻结束时间和推荐程序，自动释放杯子，批次留档。用户按需查看指引，并在机器本体操作。", "When the timer ends, the app shows the freezing end time, readiness and the recommended program, and saves the batch. Users can view the guide and operate the machine."]]],
    ],
  };
  const simpleLogic = {
    "devices-empty": [["按 Figma 1094:27064 还原设备空态；预览入口不修改本地业务数据。", "Recreates Figma 1094:27064 without changing saved business data."], ["添加按钮进入设备分类；推荐卡片可横向滚动、键盘切换，并打开产品介绍；底部导航可点击。", "Add opens the catalog; scroll or use arrow keys to explore product cards and open introductions. Bottom navigation is interactive."]],
    "device-product": [["查看所选设备的产品介绍，返回保留来源页面。", "Explore the selected product and return to its originating page."], ["IM01 使用独立介绍与确认添加流程，其他设备不模拟绑定成功。", "IM01 has a separate introduction and add flow; other devices do not simulate successful pairing."]],
    "add-device": [["点击 IM01 卡片进入功能介绍页，点击卡片本身不添加设备。", "The IM01 card opens its introduction without adding the device."], ["保留原有设备分类，新增冰淇淋机入口。", "Preserve existing device categories and add the ice cream maker entry."]],
    "add-icecream": [["展示食谱、制作记录和杯子管理功能，首次添加后进入设备助手。", "Introduce recipes, batch logs, and cup management; first-time setup opens the device assistant."], ["已添加时查看现有设备；不配网、不绑定，不读取机器状态。", "Already-added devices reuse the existing entry. No pairing, binding, or machine-state reading."]],
    home: [["聚合跨设备提醒、最近任务和内容入口；点击卡片后进入对应业务页面。", "Aggregates cross-device reminders, recent tasks, and content entries; cards open the related flow."], ["首页不直接修改 IM01 杯子或批次状态。", "Home does not directly change IM01 cup or batch state."]],
    devices: [["设备卡显示最早完成的冷冻批次及预计完成时间，多批时显示批次总数。", "The card shows the earliest batch and its expected freeze end time, with a count when multiple batches are freezing."], ["点击设备卡进入设备详情。点顶部冷冻卡查看该批倒计时，点「全部」查看所有冷冻任务。", "Open the device card for details. Tap the top summary for the countdown or All for every freezing batch."]],
    community: [["承接食谱评论、制作成果和原创投稿，内容由用户主动发布。", "Hosts recipe comments, making results, and original submissions initiated by users."], ["评论可点赞、举报和官方回复；投稿需经过审核后公开。", "Comments support likes, reports, and official replies; submissions require review before publication."]],
    mine: [["聚合 Momcozy 全局个人资料、家庭成员、设备资产和服务入口。", "Aggregates global Momcozy profile, household, device assets, and service entries."], ["IM01 专属资产进入冰淇淋机个人空间管理，避免与全局资产混用。", "IM01-specific assets are managed in the ice cream maker space rather than mixed with global assets."]],
    "icecream-mine": [["只聚合 IM01 的杯子、制作记录、收藏、做过的食谱和最近查看。", "Aggregates only IM01 cups, records, favorites, recipes made and recently viewed recipes."], ["所有入口复用对应业务页，不在个人空间内复制编辑逻辑。", "Entries reuse their business screens instead of duplicating editing logic here."]],
    "cup-timer": [["杯子选填。默认不选，同一时间只能关联一个空闲杯子。到时自动释放杯子，保留制作记录。","Choose an available cup or skip it. When the timer ends the cup is released and a timer record is saved."]],
    recipes: [["「全部」下方可查看我的收藏、我的制作，以及按冰品种类、饮食偏好、食材和 IM01 程序分组的食谱。", "All shows favorites, recipes you’ve made, and groups by dessert type, dietary preference, ingredient, and IM01 program."], ["搜索、筛选、收藏和最近查看是不同入口，共用同一食谱数据。", "Search, filters, favorites, and recents are separate entries over the same recipe data."]],
    "recipe-category-results": [["显示所选分类的全部食谱。点击食谱进入详情，返回可继续浏览同一分类。", "Shows all recipes in the selected category. Open a recipe for details and return to continue browsing that category."]],
    "recipe-results": [isMakingRecipeSearch()
      ? ["从实际食谱中搜索，仅使用本次选择的冰品种类。", "Search the recipe catalog using the dessert type selected for this search."]
      : ["显示命中数量和食谱卡片。关键词搜索覆盖全部食谱；从筛选页进入时使用已选条件。", "Shows the result count and recipe cards. Keyword searches cover the full catalog. Results opened from the filter screen use its selected filters."], ["点击食谱进入对应详情，不改变当前制作选择。", "Opening a result shows that recipe without changing the batch selection."]],
    "recipe-search": [["搜索框下方依次展示历史搜索、冰品种类和按食材发现。点击种类或食材直达结果，输入时实时联想。", "Recent searches, dessert types, and ingredient shortcuts appear below the search field. Shortcuts open results directly, and typing shows live suggestions."], ["历史按最近使用去重，最多 8 条，支持逐条删除和清空全部；输入过程不记录，也不改变制作选择。", "Keeps up to 8 unique recent searches with individual deletion and clear all; typing does not save history or change the making selection."]],
    "recipe-filter": [["在筛选页设置条件，点「查看食谱」显示对应结果。", "Set filters here, then select View recipes to see the matching results."], ["潜在过敏原只在食谱详情和制作页提示，不作为筛选条件。", "Potential allergens are shown in recipe details and making pages, not used as filters."]],
    "recipe-detail": [["份量切换同步换算食材用量；详情固定展示潜在过敏原、步骤、冷冻时间和机器程序。", "Changing portion recalculates ingredients; detail shows potential allergens, steps, freeze time, and machine program."], ["点击开始制作后把当前食谱带入第 1 步，再确认份量和杯子。", "Start making carries the recipe into Step 1, followed by portion and cup confirmation."], ["过敏原提示不能替代包装标签和交叉接触核对。", "Allergen guidance does not replace label and cross-contact checks."]],
    favorites: [["只展示用户主动收藏的食谱；取消收藏后从列表移除。", "Shows only user-saved recipes; removing a favorite removes it from the list."], ["收藏不创建制作批次，开始制作仍需进入确认页。", "Saving a recipe does not create a batch; making still begins from confirmation."]],
    "prepared-recipes": [["每个冷冻到时的食谱只显示一张卡片，点开查看食谱详情。", "Show one card per recipe whose freezer timer ended. Tap a card to open its details."]],
    recent: [["按最近打开食谱详情的时间倒序排列。", "Orders recipes by most recent detail-page view."], ["最近查看用于快速返回，不等于收藏或制作记录。", "Recents provide quick return and are neither favorites nor making records."]],
    records: [["食谱冷冻到时按批次计次，同批多杯只计一次。冷冻计时不计入。次数不代表机器实际运行次数。", "Each elapsed recipe batch counts once, regardless of cup count. Manual timers are excluded. This does not measure machine use."]],
    "record-detail": [["查看批次归档时的食谱、份量、关联杯子和冷冻起止时间。", "See the saved recipe, batch size, linked cups, and freezer start and end times."]],
    support: [["目录条目进入统一步骤详情，展示操作示意、如何操作与注意事项。", "Directory items open a shared step-detail layout with illustrations, instructions, and precautions."], ["目录底部与详情右上角可进入 Ask CozyAI；当前为本地问答演示。", "Ask CozyAI is available at the bottom of the directory and top right of each guide; Q&A is a local demo."]],
    "support-guide": [["步骤详情的两项说明可独立展开或收起；返回后回到帮助目录。", "The two detail sections expand independently; Back returns to the help directory."], ["右上角 Ask CozyAI 打开设备问答演示，不启动或控制机器。", "Ask CozyAI opens the device Q&A demo without starting or controlling the machine."]],
    "support-ai": [["支持输入问题和查看相关操作指引，使用本地示例回答，未接入外部 AI 服务。", "Accepts questions and links to relevant guides using local example answers; no external AI service is connected."], ["问答不读取或修改当前制作任务与历史记录。", "Q&A does not read or modify active batches or historical records."]],
    parts: [["用名称和示意位置区分主机、杯盖、刀轴、搅拌刀和杯子。", "Distinguishes the unit, lids, spindle, paddle, and cup by name and illustrated position."], ["部件识别只提供认知，不代表安装已经正确完成。", "Part identification provides recognition, not confirmation of correct assembly."]],
    install: [["按装刀、放杯、锁盖和安装机头的顺序展示，每步强调到位检查。", "Shows paddle, cup, lid, and head assembly in order, with a fit check at each step."], ["安装由用户在实体机器完成，APP 不检测锁定状态。", "Assembly is completed physically; the app does not detect lock state."]],
    programs: [["解释 8 个程序的适用食材、份量选择、运行方式和暂停规则。", "Explains suitable ingredients, portions, operation, and pause behavior for eight programs."], ["用户必须在机器面板选择程序并按键启动。", "The user must select the program and start it on the machine panel."]],
    cleaning: [["区分自清洁、手洗和洗碗机适用部件，并提示拆卸和完全晾干。", "Distinguishes self-clean, hand wash, and dishwasher-safe parts, including disassembly and drying."], ["为过敏成员制作前需处理食品接触面的交叉接触风险。", "Food-contact surfaces require cross-contact handling before making for an allergic member."]],
    faq: [["用户先选择错误码或问题现象，再展示可能原因和逐步处理方式。", "The user selects an error code or symptom before seeing causes and step-by-step handling."], ["无法解决或涉及安全风险时转入停止使用与售后流程。", "Unresolved or safety-related issues route to stop-use and service flows."]],
    risk: [["覆盖冒烟、异常过热、异味、漏液和部件损坏等高风险情况。", "Covers smoke, abnormal heat, odor, leakage, and damaged parts."], ["核心动作是立即停止操作、断电并联系售后，不提供继续运行建议。", "The required action is to stop, power off, and contact service, never continue operating."]],
    contact: [["收集问题类型、机型和必要描述后进入人工支持。", "Collects issue type, model, and necessary description before human support."], ["不自动上传机器日志，因为 IM01 不联网且没有远程诊断数据。", "No machine logs are uploaded because IM01 is offline and has no remote diagnostics."]],
    comments: [["评论对象绑定具体食谱，包含评分、文字、点赞、举报和官方回复。", "Comments attach to a specific recipe and include rating, text, likes, reports, and official replies."], ["举报进入平台治理流程，不直接删除其他用户内容。", "Reports enter moderation and do not directly delete another user's content."]],
    "share-result": [["从已完成批次带入食谱、成品和制作信息，用户可编辑后分享。", "Carries recipe, result, and making information from a completed batch for user editing before sharing."], ["分享不会修改原制作记录或杯子状态。", "Sharing does not change the original record or cup state."]],
    "private-recipe": [["从历史批次复制食谱快照，允许用户调整为仅自己可见的个人版本。", "Copies a historical recipe snapshot into an editable private version."], ["私有食谱与平台公开食谱分开保存，不自动进入投稿。", "Private recipes remain separate from public recipes and are not automatically submitted."]],
    "recipe-submit": [["结构化填写名称、食材、步骤、程序、份量和安全信息后提交审核。", "Submits structured name, ingredients, steps, program, portion, and safety information for review."], ["提交后内容不可直接公开，需经过平台审核和试做验证。", "Submission is not immediately public and requires review and test-kitchen validation."]],
    "submit-status": [["按已提交、审核中、需修改、试做验证和已发布展示进度。", "Shows submitted, under review, revision needed, test validation, and published stages."], ["审核反馈只影响投稿版本，不改动用户原私有食谱。", "Review feedback affects the submission version, not the user's original private recipe."]],

    "page-map": [["按页面组列出全部路由、版本和入口关系，用于核对交付范围。", "Lists all routes, versions, and entry relationships by group to verify delivery scope."], ["页面地图只描述原型结构，不代表所有版本能力已经上线。", "The map describes prototype structure and does not mean every version is released."]],
  };
  const rules = {
    app: ["一级页面负责聚合入口与提醒，不承载 IM01 的具体制作操作。", "Top-level screens aggregate entries and reminders rather than detailed IM01 making actions."],
    device: ["所有杯子与任务状态统一读取用户记录；状态决定下一步入口，APP 信息仅供参考。", "Cup and task states come from user records. State determines the next action, and app information is reference only."],
    recipe: ["食谱内容支持查找与筛选；过敏原仅作提示，仍需用户核对包装与交叉接触风险。", "Recipes support discovery and filters; allergen information is a notice only, and users must still verify labels and cross-contact risks."],
    making: ["记录入冻时间后查看机器操作；APP 不要求登记机器结果或余量，也不读取实时进度。", "After recording freezer time, view machine guidance. The app asks for no machine result or leftovers and reads no live progress."],
    record: ["食谱冷冻到时自动生成制作记录，同批只计一次。", "The freezer timer creates one making record per batch when it ends."],
    support: ["帮助内容用于识别、安装、操作和排查；出现异常过热、异味或损伤时必须停止使用并联系售后。", "Help covers identification, assembly, operation, and troubleshooting; overheating, odor, or damage requires stopping use and contacting support."],
    community: ["分享与投稿基于用户主动操作，内容需经过举报、审核和平台治理机制。", "Sharing and submissions are user-initiated and governed through reporting, review, and moderation."],

    mine: ["当前 1.0 不展示家庭成员档案。", "Household profiles are not shown in 1.0."],
    delivery: ["页面地图用于核对页面范围、入口关系和版本边界，不代表新增产品能力。", "The page map verifies screen scope, entry relationships, and version boundaries without adding product capabilities."],
  };
  panel.hidden = false;
  const detailedSections = detailedLogic[item.id] || (simpleLogic[item.id] ? [["核心机制", "CORE MECHANISM", simpleLogic[item.id]]] : null);
  if (detailedSections) {
    panel.innerHTML = `
      <div class="logic-panel-header"><h3>${T("页面核心逻辑", "Core page logic")}</h3></div>
      <div class="logic-detail-list">${detailedSections.map(([titleZh, titleEn, bullets]) => `<section class="logic-section"><span>${T(titleZh, titleEn)}</span><ul>${bullets.map(([zh, en]) => `<li>${T(zh, en)}</li>`).join("")}</ul></section>`).join("")}</div>`;
    return;
  }
  panel.innerHTML = `
    <div class="logic-panel-header">
      <h3>${T("页面核心逻辑", "Core page logic")}</h3>
    </div>
    <section class="logic-section">
      <span>${T("核心目标", "CORE GOAL")}</span>
      <p>${T(item.noteZh, item.noteEn)}</p>
    </section>
    <section class="logic-section">
      <span>${T("核心内容", "KEY CONTENT")}</span>
      <ul><li>${T(item.noteZh, item.noteEn)}</li></ul>
    </section>
    <section class="logic-section logic-rule">
      <span>${T("关键规则", "KEY RULE")}</span>
      <p>${T(...rules[item.group])}</p>
    </section>`;
}

function renderControls() {
  const themeToggle = document.querySelector("#theme-toggle");
  const languageToggle = document.querySelector("#language-toggle");
  themeToggle.textContent = state.theme === "light" ? T("深色", "Dark") : T("浅色", "Light");
  themeToggle.setAttribute("aria-label", T("切换深浅色模式", "Toggle color mode"));
  themeToggle.title = T("切换深浅色模式", "Toggle color mode");
  languageToggle.textContent = state.lang === "zh" ? "EN" : "中";
  languageToggle.setAttribute("aria-label", state.lang === "zh" ? "Switch to English" : "切换为中文");
  languageToggle.title = state.lang === "zh" ? "Switch to English" : "切换为中文";
  pageSearch.placeholder = T("输入页面或功能", "Search screens or features");
  pageSearch.parentElement.querySelector("span").textContent = T("页面搜索", "Screen search");
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.documentElement.classList.toggle("dark", state.theme === "dark");
}

function render() {
  if(!state.deviceAdded && ["icecream","icecream-mine","records","record-detail","freeze-countdown","freeze-tasks","cup-timer","make-recipe","make-portion"].includes(state.route)){
    state.route="devices"
    window.history.replaceState(null,"","#devices")
  }
  activeConfirmation = null;
  if (state.route === "task-detail") state.route = cupTarget();
  if (!renderers[state.route]) state.route = "devices";
  const returningToBatch = lastRenderedRoute === "make-recipe"
    || lastRenderedRoute === "make-portion"
    || lastRenderedRoute === "recipe-detail"
    || (navigationRestoring && navigationCurrent?.route === "make-recipe");
  if (state.route === "make-recipe" && !returningToBatch && !navigationRestoring) {
    state.makingPortion = DEFAULT_MAKING_PORTION;
    state.customMakingPortion = false;
    state.customPortionDraft = null;
    state.makingCupIds = [];
    saveState();
  }
  lastRenderedRoute = state.route;
  renderControls();
  renderCatalog();
  renderRouteMeta();
  const priorSheet = app.querySelector(".last-freeze-layer");
  app.innerHTML = renderers[state.route]();
  if (priorSheet?.dataset.origin === state.route) {
    const id = priorSheet.dataset.summaryCup;
    const trigger = app.querySelector(`[data-last-manual="${id}"], [data-timer-cup="${id}"], .cup-card[data-cup="${id}"]`);
    showManualSummary(trigger, id);
  }
  if (state.route === "recipe-search" && !navigationRestoring) app.querySelector("#recipe-query")?.focus({ preventScroll: true });
  const promoTrack = app.querySelector(".device-promo-track");
  if (promoTrack) {
    promoTrack.scrollLeft = 196;
    promoTrack.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      promoTrack.scrollBy({ left: event.key === "ArrowRight" ? 196 : -196, behavior: "smooth" });
    });
  }
  renderLogicPanel();
  app.querySelector(".mobile-scroll")?.scrollTo(0, navigationRestoring ? navigationCurrent?.scrollTop || 0 : 0);
  const cupTrack = app.querySelector("#overview-cups");
  if (cupTrack) {
    const previous = app.querySelector('[data-cup-direction="-1"]');
    const next = app.querySelector('[data-cup-direction="1"]');
    const updateArrows = () => {
      previous.disabled = cupTrack.scrollLeft <= 2;
      next.disabled = cupTrack.scrollLeft >= cupTrack.scrollWidth - cupTrack.clientWidth - 2;
    };
    if (navigationRestoring) cupTrack.scrollLeft = navigationCurrent?.cupScrollLeft || 0;
    cupTrack.addEventListener("scroll", updateArrows, { passive: true });
    updateArrows();
  }
  navigationRestoring = false;
  navigationCurrent = navigationFrame();
  saveNavigation();
  mountTour()
}

function navigationFrame() {
  return {
    route: state.route,
    cup: state.cup,
    recordId: state.recordId,
    selectedBatchId: state.selectedBatchId,
    detailRecipeIndex: state.detailRecipeIndex,
    recipeOrigin: state.recipeOrigin,
    recipeSearchOrigin: state.recipeSearchOrigin,
    recipeResultsFiltered: state.recipeResultsFiltered,
    recipeBrowseKey: state.recipeBrowseKey,
    recipeBrowseSection: state.recipeBrowseSection,
    supportGuideIndex,
    scrollTop: app.querySelector(".mobile-scroll")?.scrollTop || 0,
    cupScrollLeft: app.querySelector("#overview-cups")?.scrollLeft || 0,
  };
}

function saveNavigation() {
  try {
    sessionStorage.setItem(`${STORAGE_KEY}-navigation`, JSON.stringify({ current: navigationCurrent, trail: navigationTrail }));
  } catch {}
}

function returnToPrevious(fallback, { skipToFallback = false } = {}) {
  if (skipToFallback) {
    const previousIndex = navigationTrail.findLastIndex(({ route }) => route === fallback);
    navigationTrail = navigationTrail.slice(0, previousIndex + 1);
  }
  const previous = navigationTrail.pop();
  if (!previous || !renderers[previous.route]) {
    navigationTrail = [];
    navigationCurrent = null;
    navigate(fallback);
    return;
  }
  for (const key of ["cup", "recordId", "selectedBatchId", "detailRecipeIndex", "recipeOrigin", "recipeSearchOrigin", "recipeResultsFiltered", "recipeBrowseKey", "recipeBrowseSection"]) {
    if (previous[key] !== undefined && (key !== "cup" || CUP_DEFINITIONS[previous.cup])) state[key] = previous[key];
  }
  supportGuideIndex = previous.supportGuideIndex ?? 0;
  navigationCurrent = previous;
  navigationRestoring = true;
  state.route = previous.route;
  saveState();
  if (window.location.hash.slice(1) !== state.route) window.location.hash = state.route;
  else render();
}

function navigate(target) {
  target = resolveLegacyRoute(target);
  if (target === "task-detail") target = cupTarget();
  if (!renderers[target]) return;
  if (target === "recipe-results" && target !== state.route) {
    state.recipeResultsFiltered = state.route === "recipe-filter";
  }
  if (target === "recipe-search" && target !== state.route) {
    if (state.route !== "recipe-results") state.recipeSearchOrigin = state.route;
    if (state.route === "make-recipe") state.makingRecipeType = "";
    state.recipeSearchDraft = state.route === "recipe-results" ? state.recipeQuery : "";
    if (state.route !== "recipe-results" && state.route !== "make-recipe") state.recipeType = "";
    state.recipeHistoryEditing = false;
  }
  if (target === "recipes") {
    state.recipeSearchOrigin = "recipes";
    state.recipeType = "";
    state.recipeBrowseSection = "all";
    state.recipeShelf = "all";
  }
  if (target !== state.route) {
    const previousIndex = target === "support-guide" ? -1 : navigationTrail.findLastIndex((entry) => entry.route === target);
    if (["home", "devices", "community", "mine"].includes(target)) navigationTrail = [];
    else if (previousIndex >= 0) navigationTrail = navigationTrail.slice(0, previousIndex);
    else if (target === "icecream") {
      navigationTrail = navigationCurrent?.route === "devices" ? [navigationCurrent] : [];
    }
    else if (navigationCurrent) {
      navigationTrail.push({
        ...navigationCurrent,
        scrollTop: app.querySelector(".mobile-scroll")?.scrollTop || 0,
        cupScrollLeft: app.querySelector("#overview-cups")?.scrollLeft || 0,
      });
      navigationTrail = navigationTrail.slice(-40);
    }
  }
  if (target === "recipe-detail") {
    state.recentRecipes = [state.detailRecipeIndex, ...state.recentRecipes.filter((index) => index !== state.detailRecipeIndex)].slice(0, 12);
    saveState();
  }
  state.route = target;
  if (window.location.hash.slice(1) !== target) window.location.hash = target;
  else render();
}

function showToast(zh, en) {
  clearTimeout(toastTimer);
  toast.textContent = T(zh, en);
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function showConfirmationDialog({ title, description, confirmLabel, dismissLabel = ["取消", "Cancel"], variant = "primary", warning = false, trigger = document.activeElement, onConfirm }) {
  activeConfirmation = { trigger, onConfirm };
  (app.querySelector(".last-freeze-layer") || app.querySelector(".mobile-page")).inert = true;
  app.insertAdjacentHTML("beforeend", `<div class="confirmation-backdrop">
    <section class="confirmation-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirmation-title" aria-describedby="confirmation-description">
      ${warning ? '<div class="confirmation-mark" aria-hidden="true">!</div>' : ""}
      <h2 id="confirmation-title">${escapeHtml(title)}</h2>
      <p id="confirmation-description">${escapeHtml(description)}</p>
      <div class="confirmation-actions">
        ${button(...dismissLabel, "", "secondary", false, 'data-action="cancel-confirmation"')}
        ${button(...confirmLabel, "", variant, false, 'data-action="confirm-dialog"')}
      </div>
    </section>
  </div>`);
  app.querySelector('.confirmation-dialog [data-action="cancel-confirmation"]').focus();
}

function closeConfirmationDialog({ refresh = true } = {}) {
  const { trigger, refreshPending } = activeConfirmation;
  activeConfirmation = null;
  app.querySelector(".confirmation-backdrop")?.remove();
  (app.querySelector(".last-freeze-layer") || app.querySelector(".mobile-page")).inert = false;
  if (!refresh || !refreshPending) {
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    return;
  }
  const scrollTop = app.querySelector(".mobile-scroll").scrollTop;
  render();
  app.querySelector(".mobile-scroll").scrollTop = scrollTop;
  const action = trigger?.dataset.action;
  if (!action) return;
  const replacement = [...app.querySelectorAll("button[data-action]")].find((button) =>
    button.dataset.action === action && button.dataset.cupId === trigger.dataset.cupId,
  );
  replacement?.focus({ preventScroll: true });
}

function taskKey(id) {
  return getManualTimer(id)?.startedAt ?? getCupRuntime(id).batchId;
}

function showBatchReplacementDialog(cupIds) {
  const cupNames = cupIds.map(cupDisplayName).join(T("、", ", "));
  const replacements = new Map(cupIds.map(id => [id, taskKey(id)]));
  showConfirmationDialog({
    title: T("替换所选杯子的制作任务？", "Replace the selected cups’ batches?"),
    description: T(`${cupNames} 正在计时。替换后，原批次的其他杯子继续计时。若没有剩余杯子，原任务取消且不计次。`, `${cupNames} in use. Other cups continue. Replacing the last cup cancels the old task without counting it.`),
    confirmLabel: ["确认替换", "Replace batch"],
    warning: true,
    onConfirm: () => confirmFreezeBatch(replacements),
  });
}

function withoutCup(entry, id) {
  const ids = recordCupIds(entry);
  const cupIds = ids.filter((cupId) => cupId !== id);
  const names = entry.cupName?.split(", ") || [];
  const cupName = cupIds.map((cupId) => {
    const savedName = names.length === ids.length ? names[ids.indexOf(cupId)] : "";
    return savedName || cupDisplayName(cupId) || cupId.toUpperCase().replace("-", " ");
  }).join(", ");
  return { ...entry, cupIds, cupName };
}

function deleteCup(id) {
  refreshCupFreezeCountdowns();
  for (const [batchId, batch] of Object.entries(state.batches)) {
    if (!recordCupIds(batch).includes(id)) continue;
    const updated = withoutCup(batch, id);
    if (updated.cupIds.length) state.batches[batchId] = updated;
    else delete state.batches[batchId];
  }
  for (const [cupId, runtime] of Object.entries(state.cupRuntime)) {
    if (cupId !== id && recordCupIds(runtime).includes(id)) state.cupRuntime[cupId] = withoutCup(runtime, id);
  }
  state.makingCupIds = state.makingCupIds.filter((cupId) => cupId !== id);
  if (!state.batches[state.selectedBatchId] && !state.records.some((record) => record.id === state.selectedBatchId)) state.selectedBatchId = "";
  if (!state.records.some((record) => record.id === state.recordId)) state.recordId = "";
  delete CUP_DEFINITIONS[id];
  delete state.cupProfiles[id];
  delete state.cupRuntime[id];
  delete state.cupTimers[id];
  state.cup = Object.keys(CUP_DEFINITIONS)[0];
  if (state.timerCup === id) state.timerCup = state.cup;
  saveState();
  navigate("cups");
}

function confirmFreezeBatch(confirmedReplacements = new Map()) {
  const cupIds = state.makingCupIds.filter((id) => CUP_DEFINITIONS[id]);
  refreshCupFreezeCountdowns();
  refreshManualTimers(false);
  const occupied = cupIds.filter(id => taskKey(id) != null && confirmedReplacements.get(id) !== taskKey(id));
  if (occupied.length) {
    showBatchReplacementDialog(occupied);
    return;
  }

  const recipe = getRecipe(state.batchRecipeIndex);
  const now = Date.now();
  const frozenAt = formatDateTimeInput(new Date(now));
  const batch = {
    id: crypto.randomUUID(),
    status: "freezing",
    recipeIndex: recipe.index,
    recipeZh: recipe.zh,
    recipeEn: recipe.en,
    program: recipe.program,
    portion: state.makingPortion,
    ingredients: getRecipeIngredients(state.makingPortion, recipe.index),
    cupIds,
    cupName: cupIds.map((id) => getCupProfile(id).name).join(", ") || "",
    createdAt: frozenAt,
    frozenAt,
    freezeEndsAt: now + FREEZE_MS,
    freezeDurationHours: DEFAULT_FREEZE_HOURS,


  };
  requestTimerPermission();
  state.batches[batch.id] = batch;
  for (const id of cupIds) {
    delete state.cupTimers[id];
    const runtime = getCupRuntime(id);
    if (runtime.status !== "available") detachCupFromBatch(id);
    state.cupRuntime[id] = {
      ...batch,
      batchId: batch.id,
    };
  }
  state.selectedBatchId = batch.id;
  saveState();
  navigate("freeze-countdown");
}

function updateBatchRecipeSuggestions(input) {
  const suggestions = app.querySelector("#batch-recipe-suggestions");
  if (!suggestions) return;
  const query = input.value.trim().toLowerCase();
  const matches = matchingRecipes(query, new Set());
  suggestions.innerHTML = matches.length
    ? `<p class="suggestion-heading">${T(`找到 ${matches.length} 个食谱`, `${matches.length} recipes found`)}</p>` + matches.map((recipe) => `<div class="batch-recipe-suggestion"><button type="button" class="batch-recipe-choice" data-batch-recipe="${recipe.index}"><strong>${T(recipe.zh, recipe.en)}</strong><small>${T(recipe.metaZh, recipe.metaEn)}</small><span class="selection-hint">${T("选择此食谱", "Choose recipe")}</span></button><button type="button" class="recipe-detail-link" data-batch-recipe-detail="${recipe.index}">${T("预览详情", "Preview")}</button></div>`).join("")
    : `<div class="batch-recipe-empty"><strong>${T("没有匹配的食谱", "No matching recipes")}</strong><span>${T("试试输入食材、口味或食谱名称", "Try an ingredient, flavor, or recipe name")}</span></div>`;
  suggestions.hidden = false;
  input.setAttribute("aria-expanded", "true");
}

function closeBatchRecipeSuggestions() {
  const input = app.querySelector("#batch-recipe-query");
  const suggestions = app.querySelector("#batch-recipe-suggestions");
  if (suggestions) suggestions.hidden = true;
  if (input) {
    input.setAttribute("aria-expanded", "false");
    const recipe = getRecipe(state.batchRecipeIndex);
    input.value = T(recipe.zh, recipe.en);
  }
}

function activateElement(element) {
  if (activeConfirmation) {
    const action = element.closest(".confirmation-dialog button[data-action]")?.dataset.action;
    if (action === "cancel-confirmation" || element.matches(".confirmation-backdrop")) {
      closeConfirmationDialog();
    } else if (action === "confirm-dialog") {
      const { onConfirm } = activeConfirmation;
      closeConfirmationDialog({ refresh: false });
      onConfirm();
    }
    return;
  }
  const summary = app.querySelector(".last-freeze-layer");
  if (summary && !element.closest('[data-action="open-support-guide"]')) {
    const control = element.closest(".manual-actions button");
    if (control) return confirmManualChange(summary, control);
    if (element === summary || element.closest(".summary-close")) closeManualSummary(summary);
    return;
  }
  const timerEntry = element.closest('[data-timer-cup], [data-route-card="cup-timer"][data-cup]');
  if (timerEntry) {
    const id = timerEntry.dataset.timerCup || timerEntry.dataset.cup;
    if (manualTimerRunning(id)) return openRunningTimer(linkedTimerKey(id,getManualTimer(id)));
  }
  const lastManual = element.closest("[data-last-manual]");
  if (lastManual) return showManualSummary(lastManual);
  if (element.closest('[data-action="close-assistant"]')) return returnToPrevious("icecream", { skipToFallback: true });
  const backElement = element.closest('[data-action="navigate-back"]');
  if (backElement) {
    const fallback = backElement.dataset.fallback || "icecream";
    const leavingRecipeSearch = ["recipes", "icecream"].includes(fallback)
      && (state.route === "recipe-search" || (state.route === "recipe-results" && !state.recipeResultsFiltered));
    returnToPrevious(fallback, { skipToFallback: leavingRecipeSearch });
    return;
  }
  const cupArrow = element.closest("[data-cup-direction]");
  if (cupArrow) {
    const cupTrack = app.querySelector("#overview-cups");
    const card = cupTrack.querySelector(".cup-card");
    if (card) {
      const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(cupTrack).columnGap);
      cupTrack.scrollBy({
        left: Number(cupArrow.dataset.cupDirection) * stride,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    return;
  }
  const routeElement = element.closest("[data-route]");
  const routeTarget = routeElement?.dataset.route;
  if (routeTarget) {
    if (routeElement.closest("#catalog-nav")) {
      navigationTrail = [];
      navigationCurrent = null;
    }
    if (routeElement.dataset.recordId) { state.recordId = routeElement.dataset.recordId; }
    if(routeTarget==="cup-timer") timerDraft={name:"",cup:""};
    if (state.route === "recipe-detail" && routeTarget === "make-recipe") state.batchRecipeIndex = state.detailRecipeIndex;
    if (routeTarget === "recipe-detail") {
      state.detailRecipeIndex = Number(routeElement.dataset.recipeIndex || 0);
      state.recipeOrigin = state.route;
    }
    if (routeElement.dataset.cup) {
      state.cup = routeElement.dataset.cup;
      state.selectedBatchId = "";
    }
    if (routeTarget === "freeze-countdown") {
      state.selectedBatchId = routeElement.dataset.batchId || "";
      if (routeElement.closest(".im01-freeze-notice")) freezeCompletionNotices.shift();
    }
    saveState();
    navigate(routeTarget);
    return;
  }
  const routeCard = element.closest("[data-route-card]");
  if (routeCard) {
    if (routeCard.dataset.memberId) state.memberId = routeCard.dataset.memberId;
    if (routeCard.dataset.routeCard === "recipe-detail") {
      state.detailRecipeIndex = Number(routeCard.dataset.recipeIndex || 0);
      state.recipeOrigin = state.route;
    }
    if (routeCard.dataset.recordId) { state.recordId = routeCard.dataset.recordId; }
    if (routeCard.dataset.cup) {
      state.cup = routeCard.dataset.cup;
      if (routeCard.dataset.routeCard === "cup-timer") state.timerCup = state.cup;
      state.selectedBatchId = "";
      if (routeCard.dataset.routeCard === "make-portion") {
        const runtime = getCupRuntime(state.cup);
        state.batchRecipeIndex = runtime.recipeIndex ?? Math.max(0, recordedRecipeIndex(runtime));
        state.makingPortion = parseMakingPortion(runtime.portion) ?? DEFAULT_MAKING_PORTION;
        state.customMakingPortion = !MAKING_PORTIONS.includes(state.makingPortion);
        state.customPortionDraft = null;
        state.makingCupIds = runtime.cupIds || [state.cup];
      }
    }
    saveState();
    navigate(routeCard.dataset.routeCard);
    return;
  }
  const actionElement = element.closest("[data-action]");
  if (!actionElement) return;
  const { action, value } = actionElement.dataset;
  if (action === "cancel-recipe") {
    const batch = currentFreezeBatch();
    if (!batch || !state.batches[batch.id]) return;
    return showConfirmationDialog({
      title: T("取消本批冷冻？","Cancel this batch?"),
      description: T("本批计时和提醒将停止，所有关联杯子恢复空闲，不计入制作历史。","The timer and reminder stop. All linked cups are released. This batch will not count."),
      confirmLabel: ["确认取消","Cancel batch"], variant: "danger", trigger: actionElement,
      onConfirm: () => {
        refreshCupFreezeCountdowns();
        if (!state.batches[batch.id]) return;
        releaseBatch(batch);
        state.selectedBatchId = "";
        saveState();
        navigate("icecream");
      }
    });
  }
  if (action === "explore-device") {
    if (!Object.hasOwn(DEVICE_PRODUCTS, value)) return;
    exploredDevice = value;
    navigate("device-product");
    return;
  }
  if (action === "open-support-guide") {
    supportGuideIndex = Math.max(0, Math.min(SUPPORT_GUIDES.length - 1, Number(value) || 0));
    navigate("support-guide");
    return;
  }
  if (action === "open-support-ai") {
    supportAiOrigin = state.route;
    navigate("support-ai");
    return;
  }
  if (action === "send-support-question") {
    sendSupportQuestion();
    return;
  }
  if (action === "support-suggestion") {
    sendSupportQuestion(value);
    return;
  }
  if (action === "support-input-focus") {
    app.querySelector("#support-question")?.focus();
    return;
  }
  if (action === "record-history-view") {
    if (value !== "time" && value !== "recipe" || state.recordHistoryView === value) return;
    state.recordHistoryView = value;
    render();
    app.querySelector(`[data-action="record-history-view"][data-value="${value}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === "record-history-order") {
    if (state.recordHistoryView === "recipe") {
      state.recordRecipeOrder = state.recordRecipeOrder === "most" ? "fewest" : "most";
    } else {
      state.recordHistoryOrder = state.recordHistoryOrder === "newest" ? "oldest" : "newest";
    }
    render();
    app.querySelector('[data-action="record-history-order"]')?.focus({ preventScroll: true });
    return;
  }
  if (action === "flow-step") {
    const targetStep = Number(value);
    const currentStep = MAKING_STEPS.indexOf(state.route) + 1;
    if (!currentStep || !MAKING_STEPS[targetStep - 1] || targetStep > currentStep + 1) return;
    if (targetStep !== currentStep) navigate(MAKING_STEPS[targetStep - 1]);
    return;
  }
  if (action === "recipe-shelf") {
    if (!RECIPE_SHELVES.some(([id]) => id === value)) return;
    state.recipeShelf = value;
    render();
    app.querySelector('[data-action="recipe-shelf"][aria-pressed="true"]')?.focus({ preventScroll: true });
    return;
  }
  if (action === "recipe-category") {
    if (!RECIPE_DIET_TAGS.some(([id]) => id === value)) return;
    const previousTag = activeRecipeDietTag();
    for (const [id] of RECIPE_DIET_TAGS) state.filters.delete(id);
    if (previousTag !== value) state.filters.add(value);
    saveState();
    render();
    app.querySelector(`[data-action="recipe-category"][data-value="${CSS.escape(value)}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === "recipe-type") {
    if (!RECIPE_TYPES.some(([id]) => id === value)) return;
    const field = isMakingRecipeSearch() ? "makingRecipeType" : "recipeType";
    state[field] = state[field] === value ? "" : value;
    render();
    return;
  }
  if (action === "add-cup") {
    const usedIds = [...Object.keys(CUP_DEFINITIONS), ...state.records.flatMap(recordCupIds)];
    const number = usedIds.reduce((highest, id) => Math.max(highest, Number(/^cup-(\d+)$/.exec(id)?.[1] || 0)), 0) + 1;
    const id = `cup-${number}`;
    let nameNumber = number;
    while (cupNameTaken(`CUP ${nameNumber}`)) nameNumber += 1;
    CUP_DEFINITIONS[id] = {cupId: `CUP ${nameNumber}`, color: CUP_COLOR_OPTIONS[(number - 1) % CUP_COLOR_OPTIONS.length].value, count: "0", noteZh: "", noteEn: ""};
    state.cupRuntime[id] = { ...DEFAULT_CUP_RUNTIME };
    state.cup = id;
    if (!CUP_DEFINITIONS[state.timerCup]) state.timerCup = id;
    saveState();
    navigate("cup-edit");
    return;
  }
  if (action === "delete-cup") {
    const id = actionElement.dataset.cupId;
    if (!Object.hasOwn(CUP_DEFINITIONS, id)) return;
    const name = cupDisplayName(id);
    showConfirmationDialog({
      title: T(`删除「${name}」？`, `Delete “${name}”?`),
      description: T("已归档记录不变。该杯的计时将停止。若为批次最后一杯，原批次取消且不计次。","Saved history stays intact. The timer stops for this cup. Removing the last cup cancels the active batch."),
      confirmLabel: ["确认", "Confirm"],
      variant: "danger",
      trigger: actionElement,
      onConfirm: () => deleteCup(id),
    });
    return;
  }
  if (action === "add-member") {
    state.memberId = "";
    navigate("member-detail");
    return;
  }
  if (action === "save-member") {
    const name = app.querySelector("#member-name").value.trim();
    if (!name) { showToast("请输入成员姓名", "Enter a member name"); return; }
    const profile = {id: state.memberId || crypto.randomUUID(), name, age: app.querySelector("#member-age").value, preference: app.querySelector("#member-preference").value.trim(), allergens: [...app.querySelectorAll('input[name="member-allergen"]:checked')].map((input) => input.value)};
    state.memberProfiles = [...state.memberProfiles.filter((member) => member.id !== profile.id), profile];
    saveState();
    navigate("members");
    return;
  }
  if (action === "new-batch") {
    if (state.route === "make-ingredients") return;
    state.ingredientSelection.clear();
    state.firstPresetIngredient = null;
    state.managingIngredients = false;
    state.editingIngredient = null;
    state.makingPortion = DEFAULT_MAKING_PORTION;
    state.customMakingPortion = false;
    state.customPortionDraft = null;
    state.makingCupIds = [];
    navigate("make-ingredients");
    return;
  }
  if (action === "match-ingredient") {
    const selected = state.ingredientSelection;
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    actionElement.classList.toggle("is-selected", selected.has(value));
    actionElement.setAttribute("aria-pressed", String(selected.has(value)));
    app.querySelector("[data-ingredient-results]").innerHTML = ingredientMatchResults();
    return;
  }
  if (action === "manage-ingredients") {
    state.managingIngredients = !state.managingIngredients;
    state.editingIngredient = null;
    updateIngredientMatches();
    app.querySelector('[data-action="manage-ingredients"]')?.focus();
    return;
  }
  if (action === "edit-ingredient") {
    const previousName = state.editingIngredient;
    state.editingIngredient = state.customIngredients.includes(value) ? value : null;
    updateIngredientMatches();
    if (state.editingIngredient) app.querySelector("#ingredient-edit-form input").select();
    else if (previousName) app.querySelector(`[data-action="edit-ingredient"][data-value="${CSS.escape(previousName)}"]`)?.focus();
    return;
  }
  if (action === "remove-ingredient") {
    state.customIngredients = state.customIngredients.filter((name) => name !== value);
    state.ingredientSelection.delete(value);
    if (state.editingIngredient === value) state.editingIngredient = null;
    if (!state.customIngredients.length) state.managingIngredients = false;
    saveState();
    updateIngredientMatches();
    (app.querySelector('[data-action="manage-ingredients"]') || app.querySelector("#ingredient-input")).focus();
    return;
  }
  if (action === "dismiss-freeze-notice") {
    freezeCompletionNotices.shift();
    updateFreezeShelf();
    return;
  }
  if (action === "remake-record") {
    const record = state.records.find((item) => item.id === value);
    if (!record) return;
    const index = recordedRecipeIndex(record);
    if (index < 0) return;
    state.batchRecipeIndex = index;
    state.portion = record.portion;
    state.cup = Object.keys(CUP_DEFINITIONS).find((id) => getCupRuntime(id).status === "available" && !manualTimerRunning(id)) || state.cup;
    saveState();
    navigate("make-recipe");
    return;
  }
  if (action === "use-recipe") {
    state.batchRecipeIndex = state.detailRecipeIndex;
    state.batchSearchOpen = false;
    state.batchSearchResults = false;
    saveState();
    navigate("make-recipe");
    return;
  }
  if (action === "clear-batch-search") {
    const input = app.querySelector("#batch-recipe-query");
    input.value = "";
    input.focus();
    updateBatchRecipeSuggestions(input);
    return;
  }
  if (action === "select-recipe-browse-section") {
    if (state.recipeBrowseSection === value && (value !== "all" || state.recipeShelf === "all")) return;
    state.recipeBrowseSection = value;
    state.recipeShelf = "all";
    render();
    app.querySelector('.recipe-browse-tabs [aria-pressed="true"]')?.focus();
    return;
  }
  if (action === "open-recipe-category") {
    state.recipeBrowseKey = value;
    navigate("recipe-category-results");
    return;
  }
  if (action === "discover-recipe-type") {
    if (!RECIPE_TYPES.some(([id]) => id === value)) return;
    state.recipeType = value;
    state.recipeQuery = "";
    state.recipeHistoryEditing = false;
    navigate("recipe-results");
    return;
  }
  if (action === "discover-recipe-ingredient") {
    submitRecipeSearch(value, { fromDiscovery: true });
    return;
  }
  if (action === "search-term") {
    submitRecipeSearch(value);
    return;
  }
  if (action === "clear-recipe-search") {
    state.recipeSearchDraft = "";
    state.batchSearchResults = false;
    const input = app.querySelector("#recipe-query");
    input.value = "";
    input.focus();
    updateRecipeSearchContent();
    return;
  }
  if (action === "edit-search-history") {
    state.recipeHistoryEditing = !state.recipeHistoryEditing;
    updateRecipeSearchContent();
    return;
  }
  if (action === "delete-search-history" || action === "clear-search-history") {
    state.recipeSearchHistory = action === "clear-search-history" ? [] : state.recipeSearchHistory.filter((term) => term !== value);
    if (!state.recipeSearchHistory.length) state.recipeHistoryEditing = false;
    saveState();
    updateRecipeSearchContent();
    return;
  }
  if (action === "add-device") {
    if(!state.deviceAdded){
      clearIm01MakingData()
      tourStep=0
      state.deviceAdded=true
      saveState()
      demoStorage.setItem(tourKey,'pending')
      navigationCurrent=null
      navigationTrail=[]
      navigate('support')
      return
    }
    state.deviceAdded = true;
    saveState();
    showToast("IM01 已添加到我的设备", "IM01 added to My devices");
    navigate("devices");
    return;
  }
  if (action === "confirm-freeze-batch") {
    if (state.route === "make-portion" && !invalidCustomPortion()) confirmFreezeBatch();
    return;
  }
  if (action === "making-portion") {
    if (value !== "custom" && !MAKING_PORTIONS.includes(value)) return;
    if (value === "custom" && !state.customMakingPortion && state.route === "make-portion") {
      state.makingPortion = DEFAULT_CUSTOM_MAKING_PORTION;
    }
    state.customMakingPortion = value === "custom";
    if (!state.customMakingPortion) {
      state.customPortionDraft = null;
      state.makingPortion = value;

    }
    saveState();
    const scroll = app.querySelector(".mobile-scroll")?.scrollTop || 0;
    render();
    app.querySelector(".mobile-scroll")?.scrollTo(0, scroll);
    const input = app.querySelector("#custom-making-portion-input");
    if (input) {
      input.focus();
      input.select();
    } else {
      app.querySelector(`[data-action="making-portion"][data-value="${value}"]`)?.focus({ preventScroll: true });
    }
    return;
  }
  if (action === "making-cup" && CUP_DEFINITIONS[value]) {

    if (state.makingCupIds.includes(value)) {
      state.makingCupIds = state.makingCupIds.filter((id) => id !== value);
    } else {
      state.makingCupIds = [...state.makingCupIds, value];
    }
    const picker = app.querySelector("[data-making-cup-picker]");
    picker.innerHTML = makingCupPicker();
    picker.querySelector(`[data-value="${value}"]`)?.focus({ preventScroll: true });
    saveState();
    return;
  }
  if (action === "edit-cup") {
    state.cup = actionElement.dataset.cupId || state.cup;
    saveState();
    navigate("cup-edit");
    return;
  }
  if (action === "save-cup") {
    const cup = getCupProfile(state.cup);
    const nameInput = app.querySelector("#cup-edit-name");
    const name = nameInput.value.trim();
    if (!name || cupNameTaken(name, state.cup)) {
      nameInput.focus();
      nameInput.select();
      if (!name) showToast("请输入杯子名称", "Enter a cup name");
      else showToast("这个名称已被使用，请换一个", "This cup name is taken. Choose another.");
      return;
    }
    const color = app.querySelector('input[name="cup-color"]:checked')?.value || cup.color;
    state.cupProfiles = { ...state.cupProfiles, [state.cup]: { ...state.cupProfiles[state.cup], name, color } };
    for (const batch of Object.values(state.batches)) {
      if (batch.cupIds.includes(state.cup)) batch.cupName = batch.cupIds.map(cupDisplayName).join(", ");
    }
    saveState();
    showToast("杯子资料已保存", "Cup details saved");
    returnToPrevious("cups");
    return;
  }
  if (action === "version") state.version = value;
  if (action === "select-portion") {
    state.portion = value;
    if (state.route === "recipe-detail" || state.route === "make-portion") {
      saveState();
      updateRecipeDetailPortion();
      return;
    }
  }
  if (action === "select-cup") state.cup = value;
  if (action === "select-member") {
    if (value === "family") {
      state.selectedMemberIds = selectedMembers().length === state.memberProfiles.length
        ? [] : state.memberProfiles.map((member) => member.id);
    } else if (state.memberProfiles.some((member) => member.id === value)) {
      state.selectedMemberIds = state.selectedMemberIds.includes(value)
        ? state.selectedMemberIds.filter((id) => id !== value) : [...state.selectedMemberIds, value];
    }
    state.member = state.selectedMemberIds.length === state.memberProfiles.length && state.memberProfiles.length
      ? "family" : state.selectedMemberIds[0] || "";
  }
  if (action === "toggle-favorite") {
    const index = state.detailRecipeIndex;
    state.favorite = !state.favoriteRecipes.includes(index);
    state.favoriteRecipes = state.favorite ? [...state.favoriteRecipes, index] : state.favoriteRecipes.filter((savedIndex) => savedIndex !== index);
    saveState();
    actionElement.setAttribute("aria-pressed", String(state.favorite));
    actionElement.textContent = state.favorite ? T("♥ 已收藏", "♥ Saved") : T("♡ 收藏", "♡ Save");
    return showToast(state.favorite ? "已收藏食谱" : "已取消收藏", state.favorite ? "Recipe saved" : "Recipe removed from favorites");
  }
  if (action === "toggle-prep") {
    const index = Number(value);
    if (state.prepSteps.has(index)) state.prepSteps.delete(index);
    else state.prepSteps.add(index);
  }
  if (action === "error-code") state.errorCode = value;
  if (action === "rating") state.rating = Number(value);
  if (action === "toggle-filter") {
    if (state.filters.has(value)) state.filters.delete(value);
    else state.filters.add(value);
  }
  if (action === "reset-filters") {
    resetRecipeFilters();
    saveState();
    render();
    app.querySelector('[data-action="recipe-shelf"][aria-pressed="true"]')?.focus({ preventScroll: true });
    return;
  }
  if (action === "show-toast") showToast(actionElement.dataset.messageZh || "操作已完成", actionElement.dataset.messageEn || "Action completed");
  saveState();
  render();
}

document.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-batch-recipe], [data-batch-recipe-detail]");
  if (!choice) return;
  event.preventDefault();
  event.stopPropagation();
  const isDetail = choice.hasAttribute("data-batch-recipe-detail");
  const index = Number(isDetail ? choice.dataset.batchRecipeDetail : choice.dataset.batchRecipe);
  const recipe = getRecipe(index);
  if (isDetail) {
    state.detailRecipeIndex = index;
    state.recipeOrigin = "make-recipe";
    navigate("recipe-detail");
    return;
  }
  state.batchRecipeIndex = index;
  state.batchSearchOpen = false;
  state.batchSearchResults = false;
  const input = app.querySelector("#batch-recipe-query");
  if (input) input.value = T(recipe.zh, recipe.en);
  closeBatchRecipeSuggestions();
  saveState();
  render();
}, true);
document.addEventListener("click", (event) => activateElement(event.target));
document.addEventListener("toggle", (event) => {
  const group = event.target;
  if (!group.isConnected || !group.matches("details[data-record-recipe-group]")) return;
  const key = group.dataset.recordRecipeGroup;
  if (group.open) state.expandedRecordRecipes.add(key);
  else state.expandedRecordRecipes.delete(key);
}, true);
document.addEventListener("focusin", (event) => {
  if (event.target.matches("#recipe-query") && state.route === "make-recipe" && !state.batchSearchOpen) {
    state.batchSearchOpen = true;
    state.batchSearchResults = false;
    state.recipeSearchDraft = event.target.value;
    updateRecipeSearchContent();
  }
  if (event.target.matches("#batch-recipe-query")) {
    event.target.select();
    updateBatchRecipeSuggestions(event.target);
  }
});
document.addEventListener("input", (event) => {
  if (event.target.matches("#custom-making-portion-input")) {
    state.customPortionDraft = event.target.value;
    const value = parseMakingPortion(state.customPortionDraft);
    event.target.setAttribute("aria-invalid", String(!value));
    app.querySelector("#custom-portion-error").hidden = Boolean(value);
    const confirm = app.querySelector('[data-action="confirm-freeze-batch"]');
    if (confirm) confirm.disabled = !value;
    if (!value) return;
    state.makingPortion = value;
    const recipeIndex = state.route === "make-portion" ? state.batchRecipeIndex : state.detailRecipeIndex;
    app.querySelector("[data-recipe-ingredients]").innerHTML = recipeIngredientRows(getRecipeIngredients(value, recipeIndex));
    const cups = app.querySelector("[data-making-cup-picker]");
    if (cups) cups.innerHTML = makingCupPicker();
    saveState();
    return;
  }
  if (event.target.matches("#batch-recipe-query")) updateBatchRecipeSuggestions(event.target);
  if (event.target.matches("#recipe-query")) {
    state.recipeSearchDraft = event.target.value;
    if (state.route === "make-recipe") {
      state.batchSearchOpen = true;
      state.batchSearchResults = false;
    }
    if (!event.isComposing) updateRecipeSearchContent();
  }
});
document.addEventListener("compositionend", (event) => {
  if (!event.target.matches("#recipe-query")) return;
  state.recipeSearchDraft = event.target.value;
  if (state.route === "make-recipe") state.batchSearchResults = false;
  updateRecipeSearchContent();
});
document.addEventListener("submit", (event) => {
  const isEditingIngredient = event.target.id === "ingredient-edit-form";
  if (isEditingIngredient || event.target.id === "ingredient-input-form") {
    event.preventDefault();
    const input = event.target.elements.ingredient;
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!name) {
      input.focus();
      return;
    }
    const key = ingredientNameKey(name);
    const standard = ingredientOptions().find(([, zh, en]) => ingredientNameKey(zh) === key || ingredientNameKey(en) === key);
    const existing = state.customIngredients.find((value) => ingredientNameKey(value) === key);
    if (isEditingIngredient) {
      const previousName = state.editingIngredient;
      if (!state.customIngredients.includes(previousName)) return;
      if (standard || (existing && existing !== previousName)) {
        showToast("该食材已存在", "This ingredient already exists");
        input.focus();
        return;
      }
      state.customIngredients = state.customIngredients.map((value) => value === previousName ? name : value);
      if (state.ingredientSelection.delete(previousName)) state.ingredientSelection.add(name);
      state.editingIngredient = null;
      saveState();
      updateIngredientMatches();
      app.querySelector(`[data-action="edit-ingredient"][data-value="${CSS.escape(name)}"]`)?.focus();
      return;
    }
    if (standard) {
      const [id] = standard;
      state.ingredientSelection.add(id);
      state.firstPresetIngredient = id;
    } else {
      const customName = existing || name;
      state.firstPresetIngredient = null;
      if (state.customIngredients.at(-1) !== customName) {
        state.customIngredients = state.customIngredients.filter((value) => value !== customName);
        state.customIngredients.push(customName);
        saveState();
      }
      state.ingredientSelection.add(customName);
    }
    input.value = "";
    updateIngredientMatches();
    input.focus();
    return;
  }
  if (event.target.id !== "recipe-search-form") return;
  event.preventDefault();
  if (state.route === "make-recipe" && !state.recipeSearchDraft.trim()) {
    state.batchSearchOpen = true;
    updateRecipeSearchContent();
    app.querySelector("#recipe-query")?.focus();
    return;
  }
  submitRecipeSearch(state.recipeSearchDraft);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".recipe-search-combobox")) closeBatchRecipeSuggestions();
});
document.addEventListener("keydown", (event) => {
  const dialog = app.querySelector(".confirmation-dialog") || app.querySelector(".manual-summary");
  if (dialog) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (dialog.matches(".manual-summary")) closeManualSummary(dialog.parentElement);
      else closeConfirmationDialog();
    } else if (event.key === "Tab") {
      const buttons = [...dialog.querySelectorAll("button")];
      const next = event.shiftKey ? buttons.at(-1) : buttons[0];
      if (!dialog.contains(document.activeElement) || event.shiftKey && document.activeElement === buttons[0] || !event.shiftKey && document.activeElement === buttons.at(-1)) {
        event.preventDefault();
        next.focus();
      }
    }
    return;
  }
  if (event.key === "Enter" && !event.isComposing && event.target.matches("#support-question")) {
    event.preventDefault();
    sendSupportQuestion();
    return;
  }
  if (event.key === "Escape" && event.target.closest(".recipe-search-combobox")) {
    closeBatchRecipeSuggestions();
    return;
  }
  if (event.key === "ArrowDown" && event.target.matches("#batch-recipe-query")) {
    event.preventDefault();
    updateBatchRecipeSuggestions(event.target);
    app.querySelector("[data-batch-recipe]")?.focus();
    return;
  }
  if (["ArrowDown", "ArrowUp"].includes(event.key) && event.target.matches("[data-batch-recipe]")) {
    event.preventDefault();
    const options = [...app.querySelectorAll("[data-batch-recipe]")];
    const index = options.indexOf(event.target);
    options[(index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length]?.focus();
    return;
  }
  if (event.key === "Enter" && event.target.matches("#batch-recipe-query")) {
    event.preventDefault();
    updateBatchRecipeSuggestions(event.target);
    app.querySelector("[data-batch-recipe]")?.focus();
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-route-card], [data-action][tabindex]")) {
    event.preventDefault();
    activateElement(event.target);
  }
});

pageSearch.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderCatalog();
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  saveState();
  render();
});

document.querySelector("#language-toggle").addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  saveState();
  render();
});

window.addEventListener("hashchange", () => {
  const requested = window.location.hash.slice(1);
  const target = resolveLegacyRoute(requested);
  if (target !== requested) window.history.replaceState(null, "", `#${target}`);
  if (renderers[target] && target !== state.route) {
    const previousIndex = navigationTrail.findLastIndex((entry) => entry.route === target);
    if (previousIndex >= 0) {
      navigationTrail = navigationTrail.slice(0, previousIndex + 1);
      returnToPrevious("icecream");
      return;
    }
    navigate(target);
    return;
  }
  render();
});

if (startNewBatchFromLink) {
  navigationTrail = [];
  navigationCurrent = null;
} else if (navigationCurrent?.route === state.route) {
  for (const key of ["cup", "recordId", "selectedBatchId", "detailRecipeIndex", "recipeOrigin", "recipeSearchOrigin", "recipeResultsFiltered", "recipeBrowseKey", "recipeBrowseSection"]) {
    if (navigationCurrent[key] !== undefined && (key !== "cup" || CUP_DEFINITIONS[navigationCurrent.cup])) state[key] = navigationCurrent[key];
  }
  supportGuideIndex = navigationCurrent.supportGuideIndex ?? 0;
  navigationRestoring = true;
}
// Same-origin demo tabs share account data, never navigation or unsaved form values.
window.addEventListener("storage", event => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  const data = JSON.parse(event.newValue);
  if(data.deviceAdded!==state.deviceAdded){
    location.reload()
    return
  }
  const fields = ["records","cupProfiles","cupTimers","batches","cupRuntime","lastCompletedRecipeIndex"];
  if (JSON.stringify(CUP_DEFINITIONS) === JSON.stringify(data.cupDefinitions) &&
      fields.every(k => JSON.stringify(state[k]) === JSON.stringify(data[k]))) return;
  Object.keys(CUP_DEFINITIONS).forEach(id => delete CUP_DEFINITIONS[id]);
  Object.assign(CUP_DEFINITIONS, data.cupDefinitions);
  for (const k of fields) state[k] = data[k];
  for (const k of ["cup","timerCup"]) if (!CUP_DEFINITIONS[state[k]]) state[k] = Object.keys(CUP_DEFINITIONS)[0];
  state.makingCupIds = state.makingCupIds.filter(id => CUP_DEFINITIONS[id]);
  if (activeConfirmation) { location.reload(); return; }
  if (!["cup-edit","make-portion"].includes(state.route)) render();
  else {
    const picker = app.querySelector("[data-making-cup-picker]");
    if (picker) picker.innerHTML = makingCupPicker();
  }
});
const tourKey=STORAGE_KEY+'-intro'
let tourStep=0
app.addEventListener('click',e=>{
 if(!e.target.closest('[data-remove-im01]'))return
 showConfirmationDialog({title:T('删除冰淇淋机 IM01？','Delete ice cream maker IM01?'),description:T('删除设备将停止所有冷冻计时，并清除这台冰淇淋机的全部制作记录。重新添加后无法恢复。','All freezer timers will stop and all making records for this device will be permanently deleted.'),confirmLabel:['删除','Delete'],variant:'danger',onConfirm:()=>{
 clearIm01MakingData()
 demoStorage.removeItem(tourKey)
 state.deviceAdded=false
 saveState()
 navigate('devices')
 showToast('已删除设备','Device removed')
 }})
})
function mountTour(){
 app.querySelector('.intro-mask')?.remove()
 if(state.route!=='icecream'||demoStorage.getItem(tourKey)!=='pending')return
 const page=app.querySelector('.mobile-page')
 page.inert=true
 page.querySelector('.mobile-scroll').scrollTop=0
 const entries=[
 ['.im01-tools [data-route=support]',T('设备助手','Device assistant'),T('查看安装和上机步骤，遇到问题时也可以问 CozyAI。','Find setup instructions and ask CozyAI for help.')],
 ['.im01-tools [data-route=icecream-mine]',T('我的','Me'),T('管理杯子和设备，查看制作记录、收藏和最近浏览的食谱。','Manage cups and your device, or revisit records, favorites and recent recipes.')],
 ['.im01-recipes .section-heading',T('推荐食谱','Recommended recipes'),T('挑选喜欢的口味，或按食材搜索食谱，查看用量和做法。','Browse flavors or search by ingredient for quantities and steps.')],
 ['.ab-section .section-heading','制作记录','在这里查看哪些冰淇淋还在冷冻，哪些已到时间。冷冻结束后，点击记录查看上机指引。'],
 ['.im01-quick-actions','制作冰淇淋',split?'选食材匹配食谱，或在备好材料后点「直接冷冻计时」。':'点这里先选食材，再查看匹配的食谱。已经备好材料？也可以直接开始冷冻计时。']
 ]
 const overlay=document.createElement('div')
 overlay.className='intro-mask'
 overlay.setAttribute('role','dialog')
 overlay.setAttribute('aria-modal','true')
 overlay.setAttribute('aria-labelledby','intro-title')
 app.append(overlay)
 function draw(){
 const [sel,title,copy]=entries[tourStep]
 const end=tourStep===entries.length-1
 const panel=`<div class="intro-head"><h2 id="intro-title">${title}</h2><span>${tourStep+1} / ${entries.length}</span></div><p>${copy}</p>`
 overlay.innerHTML=`<div class="intro-focus"></div><div class="intro-box">${panel}<div class="intro-buttons">${end?'':`<button class="intro-skip">${T('跳过','Skip')}</button>`}<button class="button primary intro-next">${end?T('知道了','Got it'):T('下一步','Next')}</button></div></div>`
 const el=page.querySelector(sel),scroll=page.querySelector('.mobile-scroll')
 if(!el){finish();return}
 // The comparison page may have scrolled to history before the tour started.
 if(tourStep<3)scroll.scrollTop=0
 if(scroll.contains(el)){
  const bounds=scroll.getBoundingClientRect()
  const rect=el.getBoundingClientRect()
  if(tourStep===3||rect.top<bounds.top||rect.bottom>bounds.bottom){
   scroll.scrollTop+=rect.top-bounds.top-bounds.height*.28
  }
 }
 const target=el.getBoundingClientRect(),r=overlay.getBoundingClientRect()
 const focus=overlay.querySelector('.intro-focus'),box=overlay.querySelector('.intro-box')
 Object.assign(focus.style,{left:target.left-r.left-4+'px',top:target.top-r.top-4+'px',width:target.width+8+'px',height:target.height+8+'px'})
 const above=target.bottom+box.offsetHeight+36>r.bottom && target.top-r.top>r.bottom-target.bottom
 box.classList.toggle('above',above)
 box.style.maxHeight=Math.max(80,r.height-24)+'px'
 if(box.scrollHeight>box.clientHeight)box.style.overflowY='auto'
 const desired=(above?target.top-20-box.offsetHeight:target.bottom+20)-r.top
 box.style.top=Math.max(12,Math.min(desired,r.height-box.offsetHeight-12))+'px'
 box.style.setProperty('--tip',Math.min(r.width-60,target.left-r.left+target.width/2-20)+'px')
 if(end)focus.onclick=()=>{finish();el.querySelector('[data-choose]')?.click()}
 if(!end)overlay.querySelector('.intro-skip').onclick=finish
 const next=overlay.querySelector('.intro-next')
 next.onclick=()=>{if(end)return finish();tourStep++;draw()}
 next.focus({preventScroll:true})
 }
 function finish(){
 demoStorage.setItem(tourKey,'done')
 overlay.remove()
 page.inert=false
 page.querySelector(entries[tourStep][0])?.focus({preventScroll:true})
 }
 overlay.onkeydown=e=>{if(e.key==='Escape')finish()}
 draw()
}
window.addEventListener('resize',()=>{if(app.querySelector('.intro-mask'))mountTour()})
if(demoTour && !demoStorage.getItem(tourKey) && ['icecream','icecream-mine'].includes(state.route)){
 state.deviceAdded=true
 saveState()
 demoStorage.setItem(tourKey,state.route==='icecream'?'pending':'done')
}

const previewKey=STORAGE_KEY+'-timers', hour=3600000
const filterKey=demoTour?previewKey+'-filter':previewKey
let group=sessionStorage.getItem(filterKey)
if(!['live','done'].includes(group))group='all'
const preview=JSON.parse(demoStorage.getItem(previewKey)||'null')||{manual:[],seen:[],count:0}
function persist(){demoStorage.setItem(previewKey,JSON.stringify(preview))}
function manual(id,name,end){
 return {manual:true,id,recipeZh:name,recipeEn:name,frozenAt:new Date(end-24*hour).toISOString(),freezeEndsAt:end,endedAt:new Date(end).toISOString()}
}
// The comparison page opens an already-added device, with no fabricated records.
if(!demoTour && state.route==='icecream' && saved.deviceAdded===undefined){
 state.deviceAdded=true
 saveState()
}
persist()
// Start a device lifecycle without carrying over production history or active timers.
function clearIm01MakingData(){
 Object.assign(state,{
  records:[],batches:{},cupTimers:{},cupRuntime:createCupRuntime(),
  lastCompletedRecipeIndex:null,selectedBatchId:'',recordId:'',makingCupIds:[],
  returnRoute:''
 })
 state.expandedRecordRecipes.clear()
 freezeCompletionNotices.length=0
 pending.clear()
 timerDraft={name:'',cup:''}
 Object.assign(preview,{manual:[],seen:[],count:0})
 persist()
 group='all'
 sessionStorage.removeItem(filterKey)
 navigationCurrent=null
 navigationTrail=[]
 navigationRestoring=false
}
const icon='<span class="ab-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="14" r="7.5"/><path d="M10 2.5h4M12 3v3m0 4v4l3 2m3-8 1.6-1.6"/></svg></span>'
function filteredRecords(type){
 const now=Date.now()
 const running=type==='done'?[]:freezingTasks().filter(r=>r.freezeEndsAt>now).reverse()
 const ended=type==='live'?[]:[...state.records,...preview.manual.filter(x=>x.freezeEndsAt<=now)].sort((a,b)=>Date.parse(b.endedAt)-Date.parse(a.endedAt))
 return {type,running,items:[...running,...ended]}
}
function recordPanel({type,running,items},limit){
 const content=items.slice(0,limit).map(r=>{
  const active=running.includes(r)
  const target=active ? freezeTaskRoute(r)
   : r.manual ? `data-seen="${escapeHtml(r.id)}" data-action="open-support-guide" data-value="5"`
   : `data-route="record-detail" data-record-id="${escapeHtml(r.id)}"`
  return `<div class="ab-row${active?' ab-active':''}">
   <button ${target}>${r.manual||r.manualCupId?icon:recordThumbnail(r)}
   <span><b>${escapeHtml(batchDisplayName(r))}${active?`<em>${T('冷冻中','Freezing')}</em>`:''}</b>
   <small>${active?T('预计冷冻完成','Expected end'):T('冷冻结束','Freeze ended')}　${formatCompactTime(active?r.freezeEndsAt:r.endedAt)}</small></span><span class="chevron">${!active?`<span class="guide-label">${T('查看上机指引','View machine guide')}</span>`:''}›</span></button></div>`
 }).join('')
 return '<div class="card ab-list">'+(content||'<p class="result-summary">'+(type==='recipe'?T('冷冻结束后，记录会显示在这里。','Records appear after freezing ends.'):T('暂无记录','No records yet'))+'</p>')+'</div>'
}
function tabs(){
 return '<div class="ab-tabs">'+['all','live','done'].map((k,i)=>`<button data-filter="${k}" aria-pressed="${group===k}">${[T('全部','All'),T('冷冻中','Freezing'),T('冷冻结束','Ended')][i]}</button>`).join('')+'</div>'
}
const RECORD_HOME_LIMIT=5
function overview(){
 const limit=RECORD_HOME_LIMIT
 const all=filteredRecords('all')
 const items=group==='live'?all.running:group==='done'?all.items.slice(all.running.length):all.items
 const records={...all,type:group,items}
 const more=all.items.length>limit?['查看更多 ›','View more ›','records']:[]
 return '<section class="section-block ab-section">'+sectionHeading('制作记录','Records',...more)+tabs()+recordPanel(records,limit)+'</section>'
}
function fullHistory(){
 return mobilePage({titleZh:'制作记录',titleEn:'Records',back:'icecream',body:tabs()+recordPanel(filteredRecords(group))})
}
function timerDetail(r){
 const cup=Object.keys(CUP_DEFINITIONS).find(id=>r.id.startsWith('linked-'+id+'-'))
 return renderCupTimer({name:r.recipeZh,cup,cupName:r.cupName,start:Date.parse(r.frozenAt),end:Date.parse(r.endedAt),finishedId:r.id})
}
function repaint(){
 const y=app.querySelector('.mobile-scroll')?.scrollTop||0
 render()
 app.querySelector('.mobile-scroll').scrollTop=y
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button')
 if(!el)return
 const d=el.dataset
 if('pick' in d || 'startTimer' in d || 'newtimer' in d){
   e.stopPropagation()
   if('startTimer' in d)return beginOptionalTimer()
   if('pick' in d){
    if(cupBusy(d.pick))return
    timerDraft.cup=timerDraft.cup===d.pick?'':d.pick
    for(const c of app.querySelectorAll('[data-pick]')){
     c.classList.toggle('is-selected',timerDraft.cup===c.dataset.pick)
     c.setAttribute('aria-pressed',String(timerDraft.cup===c.dataset.pick))
    }
    return
   }
   timerDraft={name:preview.manual.find(r=>r.id===d.newtimer)?.recipeZh||'',cup:''}
   navigate('cup-timer');return
 }
 if(d.seen)if(!preview.seen.includes(d.seen)){preview.seen.push(d.seen);persist()}

 if(d.filter)group=d.filter
 sessionStorage.setItem(filterKey,group)
 if(d.timerChange){e.stopPropagation();return changeRunningTimer(el)}
 if(d.running){e.stopPropagation();return openRunningTimer(d.running)}
 if(d.filter){
   e.stopPropagation()
   const section=el.closest('.ab-section')
   if(!section)return repaint()
   const scroll=section.closest('.mobile-scroll')
   const top=scroll.scrollTop
   // Reserve only the space needed to keep the tab bar at the same viewport position.
   const remaining=scroll.scrollHeight-scroll.clientHeight-top
   section.style.minHeight=Math.max(0,Math.ceil(section.getBoundingClientRect().height-remaining))+'px'
   for(const tab of section.querySelectorAll('[data-filter]')){
    tab.setAttribute('aria-pressed',String(tab.dataset.filter===group))
   }
   section.querySelector('.ab-list').outerHTML=recordPanel(filteredRecords(group),RECORD_HOME_LIMIT)
   scroll.scrollTop=top
 }
},true)
let pending=new Set(preview.manual.filter(r=>r.freezeEndsAt>Date.now()).map(r=>r.id))
setInterval(()=>{
 const now=Date.now()
 const estimate=app.querySelector('[data-estimate]')
 if(estimate && estimate.textContent!==formatCompactTime(now+FREEZE_MS))estimate.textContent=formatCompactTime(now+FREEZE_MS)
 for(const r of preview.manual){
 if(r.freezeEndsAt>now)pending.add(r.id)
 else if(pending.delete(r.id)){app.querySelector('.ab-layer[data-timer-id="'+r.id+'"]')?.remove();repaint();showToast('冷冻计时已结束','Timer ended')}
 }
},1000)
if(matchMedia('(max-width:700px)').matches)document.body.classList.add('embedded')
if(location.search.includes('pair')){
 document.body.classList.add('embedded')
 function positionRecords(){
 if(app.querySelector(".intro-mask"))return
 const s=app.querySelector('.mobile-scroll'),a=app.querySelector('.ab-section')
 if(s&&a){
 const bottom=[...s.querySelectorAll('.ab-section')].at(-1).getBoundingClientRect().bottom
 s.scrollTop+=Math.max(a.getBoundingClientRect().top-s.getBoundingClientRect().top-8,bottom-s.getBoundingClientRect().bottom+85)
 }
 }
 if(!demoTour)window.addEventListener('load',positionRecords)
 window.addEventListener('message',e=>{
 if(e.source!==parent)return
 if(app.querySelector('.intro-mask'))return
 if(e.data==='records'||e.data==='top'){
 state.route='icecream';navigationTrail=[];app.querySelector('.ab-layer')?.remove();render()
 if(e.data==='records')positionRecords()
 }
 })
}

refreshCupFreezeCountdowns(false);
refreshManualTimers(false, false);
render();
setInterval(() => {
  refreshCupFreezeCountdowns();
  refreshManualTimers();
}, 1000);
