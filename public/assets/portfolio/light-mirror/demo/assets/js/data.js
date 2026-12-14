/* 光镜演示 · 共享样例数据 */
window.GJ = window.GJ || {};
GJ.STORAGE_KEY = "guangjing-demo-r55-v3";

GJ.defaultState = () => ({
  project: {
    id: "prj-autumn-catalog",
    name: "秋冬服装型录",
    client: "岚拾服饰",
    date: "2026-12-12",
    location: "上海 · 静安摄影棚 A",
    status: "拍摄中"
  },
  team: [
    { id:"t1", role:"摄影师", name:"KITAO" },
    { id:"t2", role:"造型", name:"林可" },
    { id:"t3", role:"灯光助理", name:"周澄" },
    { id:"t4", role:"客户代表", name:"沈一" }
  ],
  photos: [
    { id:"pA", file:"A_landscape.jpg", name:"A · 全身横构图", orient:"H", stars:3, flag:"pick", shot:true, shotId:"06", wardrobe:"w1",
      variants:[{id:"vA0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vA0" },
    { id:"pB", file:"B_portrait.jpg", name:"B · 半身竖构图", orient:"V", stars:4, flag:"pick", shot:true, shotId:"03",wardrobe:"w1",
      variants:[{id:"vB0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vB0" },
    { id:"pC", file:"C_collar_detail.jpg", name:"C · 衣领近景", orient:"S", stars:5, flag:"pick", shot:true, shotId:"06", wardrobe:"w1", texture:"C_collar_texture.jpg",
      variants:[{id:"vC0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vC0" },
    { id:"pD", file:"D_flatlay.jpg", name:"D · 工装外套", orient:"V", stars:2, flag:"", shot:true, shotId:"08",wardrobe:"w3",
      variants:[{id:"vD0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vD0" },
    { id:"pI", file:"I_extra_full.jpg", name:"I · 联机补拍", orient:"V", stars:0, flag:"", shot:false, shotId:"", wardrobe:"w1",
      variants:[{id:"vI0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vI0" },
    { id:"pE", file:"E_profile.jpg", name:"E · 侧面轮廓", orient:"V", stars:3, flag:"", shot:false, shotId:"04",wardrobe:"w2",
      variants:[{id:"vE0",name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}], mainVariant:"vE0" }
  ],
  assets: [
    { id:"a1", file:"F_mood_ref.jpg", name:"情绪参考 · 驼色大衣街拍", tags:["情绪","大衣","型录"], color:"#B08A5E", source:"Eagle", analysis:"驼色双排扣大衣 · 秋冬街拍" },
    { id:"a2", file:"G_ref_street.jpg", name:"格纹大衣街景", tags:["大衣","街景"], color:"#3A4550", source:"本地", analysis:"深蓝格纹大衣 · 秋冬" },
    { id:"a3", file:"H_ref_studio.jpg", name:"驼色大衣棚感", tags:["大衣","棚感"], color:"#A87850", source:"Eagle", analysis:"男士驼色大衣 · 秋冬型录" },
    { id:"a4", file:"C_collar_detail.jpg", name:"衣领质感参考", tags:["细节","大衣"], color:"#5C3A26", source:"项目", analysis:"大衣翻领纹理（深色近景）" }
  ],
  shots: [
    { id:"01", name:"开场全身", lens:"85mm", note:"建立人物与外套关系" },
    { id:"02", name:"行走动势", lens:"50mm", note:"裙摆与步伐" },
    { id:"03", name:"半身表情", lens:"85mm", note:"眼神与领口" },
    { id:"04", name:"侧面轮廓", lens:"105mm", note:"肩线与剪影" },
    { id:"05", name:"手部细节", lens:"100mm", note:"袖口纽扣" },
    { id:"06", name:"衣领近景", lens:"100mm Macro", note:"棕色翻领外套纹理 · 重点镜", wardrobe:"w1" },
    { id:"07", name:"背影", lens:"50mm", note:"外套剪裁" },
    { id:"08", name:"工装外套", lens:"50mm", note:"补拍备用" }
  ],
  wardrobe: [
    { id:"w1", name:"棕色翻领外套", type:"外套", color:"驼色/棕色", note:"秋冬主推 · 驼色大衣（与样片 B 同一拍摄）", img:"W_camel_coat.jpg", texture:"C_collar_texture.jpg", detail:"C_collar_detail.jpg", shots:["06"] },
    { id:"w2", name:"深蓝格纹大衣", type:"外套", color:"深蓝", note:"街景参考同款气质", img:"G_ref_street.jpg" },
    { id:"w3", name:"橄榄绿工装外套", type:"外套", color:"军绿", note:"补拍镜可用", img:"D_flatlay.jpg" }
  ],
  schedule: [
    { t:"09:00", item:"造型准备" },
    { t:"10:00", item:"灯光试片" },
    { t:"10:30", item:"镜头 01–04" },
    { t:"13:00", item:"午休" },
    { t:"14:00", item:"镜头 05–06 衣领近景" },
    { t:"16:00", item:"平铺与补拍" },
    { t:"17:30", item:"收工 · 归片" }
  ],
  budget: [
    { item:"摄影棚租金", amount:3200 },
    { item:"模特", amount:2500 },
    { item:"造型", amount:1200 },
    { item:"餐饮交通", amount:600 }
  ],
  lights: [
    { name:"主光", gear:"Profoto B10X", pos:"左前 45°", power:"5.0" },
    { name:"辅光", gear:"柔光箱 120", pos:"右前", power:"3.5" },
    { name:"轮廓", gear:"条形箱", pos:"后方", power:"2.0" }
  ],
  gear: ["Sony A7M4 ×2", "FE 85/1.4", "FE 100 Macro", "Profoto B10X 双灯"],
  venue: { name:"静安摄影棚 A", address:"上海市静安区 · 演示地址", note:"白墙 · 无窗光控制" },
  doc: "秋冬服装型录 · 通告说明\n\n客户：岚拾服饰\n日期：2026-12-12\n重点镜：06 衣领近景 — 棕色翻领外套需看清毛呢纹理。\n交付：JPEG 预览 + TIFF16 精修。",
  annotations: { "06": [{ by:"林可", text:"领口纽扣请保持水平，翻领纹理要清楚。", at:"10:12" }] },
  canvasItems: [],
  filmstripExtra: [], // simulated tether shots
  selection: {
    sent: null, // { photoId, variantId, editsSnapshot, label }
    clientPicks: [],
    confirmed: false,
    receipt: null,
    frozenDelivery: null // snapshot at confirm
  },
  lighttable: { items: [], lit: false },
  filmJobs: [],
  finance: [
    { date:"2026-12-01", type:"收入", item:"岚拾 · 定金", amount:8000 },
    { date:"2026-12-10", type:"支出", item:"棚租预付", amount:-1600 },
    { date:"2026-12-12", type:"支出", item:"当日造型", amount:-1200 }
  ],
  history: [
    { id:"h1", project:"春夏预览片", date:"2026-06-20", delivery:"已交付 · 回执 #R-2406" },
    { id:"h2", project:"秋冬服装型录", date:"2026-12-12", delivery:"进行中" }
  ],
  demoStep: 0,
  currentPhoto: "pB",
  compare: [],
  route: "workbench",
  routeSeg: null,
  ui: { narrowInsp: false }
});

GJ.analysis = {"F_mood_ref.jpg":{"pal":[{"rgb":[25,32,37],"pct":0.2182},{"rgb":[175,164,149],"pct":0.2081},{"rgb":[201,180,161],"pct":0.1158},{"rgb":[106,93,81],"pct":0.1004},{"rgb":[145,114,93],"pct":0.0997},{"rgb":[166,138,115],"pct":0.0983}],"hist":[[5,456,587,575,458,488,408,354,318,342,375,309,414,513,542,604,595,643,702,864,779,948,1155,707,525,147,7,2,2,0,0,0],[820,400,365,277,280,336,328,278,250,226,209,275,239,315,314,337,434,506,560,665,673,783,986,1257,1147,743,531,193,64,26,7,0],[4,269,578,680,557,515,436,411,370,367,399,370,477,549,556,571,566,652,695,804,805,914,1145,602,464,58,6,2,2,0,0,0],[0,0,138,789,971,832,771,652,560,498,592,598,632,588,645,545,552,605,776,922,1022,510,376,222,18,4,1,1,4,0,0,0]],"mean":117.42,"sd":57.27,"dark":0.2427,"bright":0.0464,"sat":35.94,"warm":29.6},"G_ref_street.jpg":{"pal":[{"rgb":[17,24,32],"pct":0.3021},{"rgb":[204,204,206],"pct":0.2519},{"rgb":[174,172,169],"pct":0.2046},{"rgb":[99,94,92],"pct":0.0529},{"rgb":[155,99,101],"pct":0.0484},{"rgb":[196,183,175],"pct":0.0298}],"hist":[[169,611,1967,700,383,285,232,208,207,191,177,204,240,252,199,209,162,185,210,281,328,457,745,1325,1466,1417,774,132,41,30,35,2],[2103,570,304,388,357,227,191,201,188,174,156,167,160,132,159,165,172,248,249,314,388,543,759,1402,1600,1552,718,160,24,27,24,2],[174,592,1742,926,439,293,239,225,203,227,208,273,262,180,155,169,132,188,199,266,320,457,747,1339,1457,1395,773,132,43,29,38,2],[33,224,632,1103,1403,699,324,234,214,219,212,222,271,204,221,161,151,213,259,307,400,499,655,1028,1288,1333,890,263,64,42,46,10]],"mean":123.42,"sd":76.81,"dark":0.3303,"bright":0.2739,"sat":16.29,"warm":0.63},"H_ref_studio.jpg":{"pal":[{"rgb":[96,91,98],"pct":0.3158},{"rgb":[163,158,147],"pct":0.2357},{"rgb":[217,207,171],"pct":0.137},{"rgb":[220,226,220],"pct":0.0632},{"rgb":[27,32,41],"pct":0.0609},{"rgb":[136,119,112],"pct":0.0464}],"hist":[[0,0,53,200,29,58,44,49,141,315,348,363,306,257,248,269,247,230,260,291,268,295,280,229,301,298,290,238,150,63,22,2],[0,18,219,30,34,41,32,41,171,279,306,291,251,237,240,237,259,254,275,317,345,284,229,274,272,263,245,261,227,128,68,16],[0,0,48,199,37,63,44,55,167,337,341,390,292,250,249,262,235,226,243,280,259,283,270,236,288,292,281,248,156,78,33,2],[0,0,0,52,187,38,47,67,71,139,329,476,396,384,309,416,406,407,426,402,303,276,211,176,148,106,50,37,39,66,111,69]],"mean":139.12,"sd":54.69,"dark":0.0706,"bright":0.2199,"sat":24.75,"warm":11.0},"C_collar_detail.jpg":{"pal":[{"rgb":[23,25,23],"pct":0.4484},{"rgb":[163,162,154],"pct":0.2465},{"rgb":[210,208,204],"pct":0.111},{"rgb":[99,100,90],"pct":0.0597},{"rgb":[208,196,185],"pct":0.0281},{"rgb":[210,178,157],"pct":0.0265}],"hist":[[449,1295,1620,1167,707,442,401,360,204,162,123,136,136,156,180,147,303,419,662,579,563,667,529,416,530,647,606,218,0,0,0,0],[544,1427,1924,882,536,347,329,281,265,181,139,142,141,124,176,141,241,379,591,621,507,556,637,370,427,569,789,375,175,8,0,0],[446,1274,1532,1214,730,460,422,369,203,154,140,128,137,155,188,151,295,430,650,585,607,633,522,458,526,605,592,218,0,0,0,0],[614,1273,1552,1251,817,588,422,200,172,133,143,136,157,198,198,250,426,674,657,630,544,461,380,414,442,598,465,29,0,0,0,0]],"mean":98.48,"sd":74.17,"dark":0.4668,"bright":0.1429,"sat":10.78,"warm":8.1}};
GJ.photoUrl = (file) => "assets/photos/" + file;
GJ.thumbUrl = (file) => "assets/photos/thumb_" + file;

GJ.load = () => {
  try {
    const raw = localStorage.getItem(GJ.STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e){}
  return GJ.defaultState();
};
GJ.save = (st) => { localStorage.setItem(GJ.STORAGE_KEY, JSON.stringify(st)); };
GJ.reset = () => { localStorage.removeItem(GJ.STORAGE_KEY); return GJ.defaultState(); };

GJ.getPhoto = (st, id) => st.photos.find(p => p.id === id);
GJ.getMainVariant = (p) => p.variants.find(v => v.id === p.mainVariant) || p.variants[0];
GJ.cssFilter = (ed) => {
  const e = ed || {};
  const brightness = 1 + (e.exp||0)/100;
  const contrast = 1 + (e.con||0)/100;
  const saturate = 1 + (e.sat||0)/100;
  const hue = (e.temp||0) * 0.15;
  const sepia = Math.max(0, (e.temp||0))/200;
  return `brightness(${brightness}) contrast(${contrast}) saturate(${saturate}) hue-rotate(${hue}deg) sepia(${sepia})`;
};
