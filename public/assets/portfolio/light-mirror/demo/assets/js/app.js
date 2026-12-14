/* 光镜 Kitao Studio 演示版 R5.5 */
(() => {
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
let S = GJ.load();
const toast = (msg) => { const t=document.createElement("div"); t.className="toast"; t.textContent=msg; $("#toasts").appendChild(t); setTimeout(()=>t.remove(),3200); };
const persist = () => GJ.save(S);
const photo = (id) => GJ.getPhoto(S, id) || S.photos[0];
const mainV = (p) => GJ.getMainVariant(p);

const ICO = {
  workbench:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
  assets:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  workflow:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4"/></svg>',
  calendar:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
  planning:'<svg class="ico" viewBox="0 0 24 24"><path d="M8 4h9a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V6a2 2 0 0 1 2-2h3"/><path d="M9 9h8M9 13h6"/></svg>',
  shoot:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="13" r="4"/><path d="M4 9h3l2-3h6l2 3h3v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  darkroom:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/></svg>',
  finance:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 19V5M4 17h16M8 13V9m4 4V7m4 6v-3"/></svg>',
  canvas:'<svg class="ico" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 14 3-3 2 2 3-4"/></svg>',
  toolbox:'<svg class="ico" viewBox="0 0 24 24"><path d="M3 10h18v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  tasks:'<svg class="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17"/></svg>',
  settings:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
  license:'<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  help:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.6 1.1-1.6 2.3M12 17h.01"/></svg>'
};

const NAV = [
  {id:"workbench",label:"工作台"},{id:"assets",label:"素材库"},{id:"workflow",label:"归片工作区"},
  {id:"calendar",label:"工作日历"},{id:"planning",label:"策划中心"},{id:"shoot",label:"拍摄 · 选片"},
  {id:"darkroom",label:"暗室"},{id:"finance",label:"摄影收支"}
];
const NAV2 = [
  {id:"canvas",label:"自由画布"},{id:"toolbox",label:"工具箱"},{id:"tasks",label:"任务中心"},
  {id:"settings",label:"设置"},{id:"license",label:"授权与版本"},{id:"help",label:"帮助"}
];

function go(route, seg){ S.route=route; S.routeSeg=seg||null; if(route!=="darkroom") S._ltOpen=false; persist(); render(); }
function layoutFit(){ $("#shell").classList.toggle("narrow", window.innerWidth<=1280); }

function modal(title, body, buttons){
  const root=$("#modal-root"); root.innerHTML="";
  const mask=document.createElement("div"); mask.className="modal-mask";
  const box=document.createElement("div"); box.className="modal";
  const head=document.createElement("header");
  const strong=document.createElement("strong"); strong.textContent=title;
  const sp=document.createElement("span"); sp.style.flex="1";
  const xc=document.createElement("button"); xc.type="button"; xc.className="btn ghost"; xc.textContent="✕"; xc.onclick=()=>root.innerHTML="";
  head.append(strong,sp,xc);
  const bodyEl=document.createElement("div"); bodyEl.className="body"; bodyEl.innerHTML=body;
  const foot=document.createElement("footer");
  box.append(head,bodyEl,foot); mask.appendChild(box); root.appendChild(mask);
  mask.onclick=(e)=>{ if(e.target===mask) root.innerHTML=""; };
  (buttons||[{label:"关闭"}]).forEach(b=>{
    const btn=document.createElement("button"); btn.type="button"; btn.className="btn"+(b.primary?" primary":"");
    btn.textContent=b.label; btn.onclick=()=>{ if(b.fn) b.fn(); if(!b.keep) root.innerHTML=""; };
    foot.appendChild(btn);
  });
}
function lightbox(src, textureSrc, caption){
  const root=$("#modal-root"); let mode="fit", cur=src;
  const draw=()=>{
    root.innerHTML="";
    const wrap=document.createElement("div"); wrap.className="lightbox-img";
    const tools=document.createElement("div"); tools.className="tools";
    const bt=document.createElement("button"); bt.type="button"; bt.className="btn"; bt.id="lb-tex"; bt.textContent=mode==="tex"?"适应窗口":"原始尺寸看纹理";
    if(!textureSrc) bt.style.display="none";
    const bx=document.createElement("button"); bx.type="button"; bx.className="btn"; bx.id="lb-close"; bx.textContent="关闭"; bx.onclick=()=>closeLb();
    tools.append(bt,bx);
    const img=document.createElement("img"); img.src=cur; img.alt="大图"; img.id="lb-img"; img.dataset.mode=mode; img.dataset.src=cur;
    if(mode==="tex"){ img.style.maxWidth="none"; img.style.maxHeight="none"; wrap.classList.add("tex"); }
    const cap=document.createElement("div"); cap.className="lb-cap"; cap.id="lb-cap"; cap.textContent=(caption||"")+(mode==="tex"?" · 原始尺寸纹理":"");
    wrap.append(tools,img,cap); root.appendChild(wrap);
    wrap.onclick=(e)=>{ if(e.target===wrap) closeLb(); };
    bt.onclick=()=>{ if(!textureSrc){ toast("无更高分辨率纹理"); return; } mode=mode==="tex"?"fit":"tex"; cur=mode==="tex"?textureSrc:src; draw(); };
    document.onkeydown=(ev)=>{ if(ev.key==="Escape"){ closeLb(); } };
  };
  const closeLb=()=>{ root.innerHTML=""; document.onkeydown=null; };
  draw();
}

function renderNav(){
  const nav=$("#nav"); nav.innerHTML="";
  const mk=(n,parent)=>{
    const b=document.createElement("button"); b.type="button"; b.className="nav-item"+(S.route===n.id?" active":"");
    b.innerHTML=(ICO[n.id]||"")+"<span class=\"lbl\">"+n.label+"</span>";
    b.onclick=()=>go(n.id); parent.appendChild(b);
  };
  NAV.forEach(n=>mk(n,nav));
  const sep=document.createElement("div"); sep.className="nav-sep"; nav.appendChild(sep);
  const foot=document.createElement("div"); foot.className="nav-foot";
  NAV2.forEach(n=>mk(n,foot)); nav.appendChild(foot);
}

function filmSel(){ return (S.route==="shoot" && (S.routeSeg||"tether")==="tether") ? (S.tetherView||"") : S.currentPhoto; }
function filmHtml(){
  const ids=S.photos.filter(p=>p.shot).map(p=>p.id).concat(S.filmstripExtra||[]);
  return "<div class=\"filmstrip\" id=\"filmstrip\">"+ids.map(id=>{
    const p=photo(id); if(!p) return "";
    return "<div class=\"f "+(filmSel()===p.id?"sel":"")+"\" data-fp=\""+p.id+"\" title=\""+p.name+"\"><img src=\""+GJ.thumbUrl(p.file)+"\" alt=\"\"/><div class=\"stars\">"+"★".repeat(p.stars)+"</div></div>";
  }).join("")+"</div>";
}

function starsTxt(n){ n=n||0; return "★".repeat(n)+"☆".repeat(5-n); }
function progressRows(){
  const shot=S.shots.length, done=S.shots.filter(s=>S.photos.some(p=>p.shot&&p.shotId===s.id)).length;
  const rated=S.photos.filter(p=>p.shot&&p.stars>=3).length, total=S.photos.filter(p=>p.shot).length;
  const edited=S.photos.filter(p=>p.variants.some(v=>Object.values(v.edits).some(x=>x))).length;
  const sel=S.selection.confirmed?"客户已确认":(S.selection.sent?"已送选 · 待客户确认":"未送选");
  const del=S.selection.receipt?"已生成回执 #"+S.selection.receipt.id:"未交付";
  return [
    ["策划 · 通告","已确认 · "+shot+" 个镜头",1],
    ["拍摄","已拍 "+done+" / "+shot+" 个分镜",done/shot],
    ["归片评级","3★ 以上 "+rated+" / "+total+" 张",total?rated/total:0],
    ["暗室调整","已调整 "+edited+" 张",edited?Math.min(1,edited/3):0],
    ["客户选片",sel,S.selection.confirmed?1:(S.selection.sent?.5:0)],
    ["交付",del,S.selection.receipt?1:0]
  ];
}
function viewWorkbench(){
  const steps=[["素材找参考","assets"],["策划与通告","planning"],["模拟联机拍摄","shoot"],["归片评级","workflow"],["暗室调整","darkroom"],["客户选片","shoot"],["交付回执","shoot"]];
  const segs=["","","tether","","","select","delivery"];
  let h="<div class=\"toolbar\"><strong>工作台</strong><div class=\"seg\"><button type=\"button\" class=\"on\" id=\"wb-ov\">概览</button><button type=\"button\" id=\"wb-hi\">项目历史</button></div><span style=\"flex:1\"></span><button class=\"btn\" type=\"button\" id=\"btn-demo-start\">开始演示</button></div>";
  h+="<div class=\"page-scroll\" id=\"wb-body\"><div class=\"wb-hero\">";
  h+="<div class=\"card panel\"><h4>当前项目</h4><div class=\"kpi\" style=\"font-size:18px\">"+S.project.name+"</div><p class=\"muted\">"+S.project.client+" · "+S.project.date+"</p><p class=\"muted\">"+S.project.location+"</p><div class=\"kv\"><span>状态</span><b>"+S.project.status+"</b></div><div class=\"kv\"><span>团队</span><b>"+S.team.map(t=>t.name).join(" · ")+"</b></div><div style=\"display:flex;gap:6px;margin-top:8px;flex-wrap:wrap\"><button class=\"btn primary\" type=\"button\" data-go=\"planning\">打开策划</button><button class=\"btn\" type=\"button\" data-go=\"darkroom\">进入暗室</button><button class=\"btn\" type=\"button\" data-go=\"shoot\">拍摄 · 选片</button></div></div>";
  h+="<div class=\"card panel\"><h4>今日安排 · 12 月 12 日</h4><div class=\"sched\">"+S.schedule.map((x,i)=>"<div class=\"sr\"><span class=\"muted\">"+x.t+"</span><span>"+x.item+"</span><span class=\"muted\">"+(i<3?"已完成":(i===3?"—":"待进行"))+"</span></div>").join("")+"</div><button class=\"btn\" type=\"button\" data-go=\"calendar\" style=\"margin-top:8px\">打开工作日历</button></div>";
  h+="<div class=\"card panel\"><h4>演示路径</h4><ol class=\"steps\">"+steps.map((s,i)=>"<li class=\""+(i===(S.demoStep||0)?"cur":"")+"\" data-step=\""+i+"\" data-sroute=\""+s[1]+"\" data-sseg=\""+segs[i]+"\">"+s[0]+"</li>").join("")+"</ol></div></div>";
  h+="<div class=\"card panel\"><h4>项目样片（共用状态 · 点击进暗室）</h4><div class=\"wb-photos\">";
  h+=S.photos.map(p=>"<div class=\"ph\" data-op=\""+p.id+"\"><img src=\""+GJ.thumbUrl(p.file)+"\" alt=\"\"/><div class=\"cap\">"+p.name+" · "+(p.shot?starsTxt(p.stars):"未拍")+"</div></div>").join("");
  h+="</div></div>";
  h+="<div class=\"wb-lower\"><div class=\"card panel\"><h4>项目进度</h4><table class=\"table prog\">"+progressRows().map(r=>"<tr><td style=\"width:110px\">"+r[0]+"</td><td><div class=\"bar\"><i style=\"width:"+Math.round(r[2]*100)+"%\"></i></div></td><td class=\"muted\" style=\"width:190px\">"+r[1]+"</td></tr>").join("")+"</table></div>";
  const todos=[["确认 06 镜翻领纹理批注","planning","shots",false],["联机补拍 I · 联机补拍","shoot","tether",S.photos.find(p=>p.id==="pI").shot],["归片：为未评级照片打星","workflow","",S.photos.filter(p=>p.shot&&!p.stars).length===0],["暗室：B 调亮后送选","darkroom","",!!S.selection.sent],["客户确认后导出 JPEG / TIFF16","shoot","delivery",!!S.selection.receipt]];
  h+="<div class=\"card panel\"><h4>待办</h4>"+todos.map(t=>"<div class=\"todo"+(t[3]?" done":"")+"\" data-troute=\""+t[1]+"\" data-tseg=\""+t[2]+"\"><span class=\"box\">"+(t[3]?"✓":"")+"</span><span>"+t[0]+"</span></div>").join("")+"</div>";
  h+="<div class=\"card panel\"><h4>交付状态</h4><div class=\"kv\"><span>送选</span><b>"+(S.selection.sent?"B · 亮版快照":"—")+"</b></div><div class=\"kv\"><span>客户确认</span><b>"+(S.selection.confirmed?"已确认 · 版本已冻结":"未确认")+"</b></div><div class=\"kv\"><span>回执</span><b>"+(S.selection.receipt?S.selection.receipt.id+" · "+S.selection.receipt.at:"—")+"</b></div><div style=\"display:flex;gap:6px;margin-top:8px\"><button class=\"btn\" type=\"button\" data-go=\"shoot\" data-goseg=\"delivery\">打开交付页</button><button class=\"btn\" type=\"button\" id=\"wb-hist2\">项目历史</button></div></div></div>";
  h+="</div>"; return h;
}
function bindWorkbench(){
  $$("[data-go]").forEach(b=>b.onclick=()=>{ if(b.dataset.goseg){ S.routeSeg=b.dataset.goseg; } go(b.dataset.go, b.dataset.goseg||null); });
  $("#btn-demo-start").onclick=()=>{ S.demoStep=0; persist(); go("assets"); toast("演示：素材库找参考"); };
  $$("[data-op]").forEach(b=>b.onclick=()=>{ S.currentPhoto=b.dataset.op; persist(); go("darkroom"); });
  $$("[data-step]").forEach(b=>b.onclick=()=>{ S.demoStep=+b.dataset.step; if(b.dataset.sroute==="planning") S._planTab="callsheet"; persist(); go(b.dataset.sroute, b.dataset.sseg||null); });
  $$("[data-troute]").forEach(b=>b.onclick=()=>{ if(b.dataset.troute==="planning") S._planTab=b.dataset.tseg||"callsheet"; persist(); go(b.dataset.troute, b.dataset.troute==="planning"?null:(b.dataset.tseg||null)); });
  const h2=$("#wb-hist2");
  $("#wb-hi").onclick=()=>{
    $("#wb-body").innerHTML="<div class=\"card panel\"><h4>项目历史</h4><table class=\"table\"><thead><tr><th>项目</th><th>日期</th><th>客户</th><th>交付</th><th></th></tr></thead><tbody>"
      +S.history.map(h=>"<tr><td>"+h.project+"</td><td>"+h.date+"</td><td>"+(h.id==="h1"?"示例客户 · 春禾":S.project.client)+"</td><td>"+h.delivery+"</td><td>"+(h.id==="h2"?"<button class=\"btn\" type=\"button\" id=\"open-receipt\">查看交付记录</button>":"<button class=\"btn\" type=\"button\" data-arch=\"h1\">查看归档回执</button>")+"</td></tr>").join("")
      +"</tbody></table><button class=\"btn\" type=\"button\" id=\"back-ov\">返回概览</button></div><div class=\"card panel\" id=\"arch-box\" style=\"display:none\"></div>";
    $("#back-ov").onclick=()=>render();
    const ar=$("[data-arch]"); if(ar) ar.onclick=()=>{ const b=$("#arch-box"); b.style.display="block"; b.innerHTML="<h4>归档回执 · 春夏预览片</h4><div class=\"kv\"><span>回执号</span><b>#R-2406</b></div><div class=\"kv\"><span>交付日期</span><b>2026-06-20</b></div><div class=\"kv\"><span>内容</span><b>精修 12 张 · JPEG + TIFF16</b></div><div class=\"kv\"><span>状态</span><b>客户已签收（样例）</b></div>"; };
    const br=$("#open-receipt"); if(br) br.onclick=()=>{ if(S.selection.receipt) go("shoot","delivery"); else { toast("尚未生成回执"); go("shoot","select"); } };
  };
  if(h2) h2.onclick=()=>$("#wb-hi").click();
  $("#wb-ov").onclick=()=>render();
}

function viewAssets(){
  const q=(S._assetQ||"").toLowerCase(); const color=S._assetColor||""; const coll=S._assetColl||"";
  let list=S.assets.filter(a=>!q || (a.name+a.tags.join()+a.source).toLowerCase().includes(q));
  if(color==="棕") list=list.filter(a=>/棕|暖|驼|皮衣|8B5|A878|5C|B08/i.test(a.color+a.name+a.analysis));
  if(color==="灰") list=list.filter(a=>/灰|冷|蓝|3A45/i.test(a.color+a.name+a.analysis));
  if(coll==="eagle") list=list.filter(a=>a.source==="Eagle");
  if(coll==="cloth") list=list.filter(a=>a.tags.some(t=>/大衣|细节/.test(t)));
  const st=S.assetStars||{};
  let h="<div class=\"toolbar\"><strong>素材库</strong> <input class=\"input\" id=\"asset-q\" value=\""+(S._assetQ||"")+"\" placeholder=\"搜索名称 / 标签 / 来源\" style=\"width:190px\"/> ";
  h+="<button class=\"chip "+(!color?"on":"")+"\" data-ac=\"\">全部颜色</button> <button class=\"chip "+(color==="棕"?"on":"")+"\" data-ac=\"棕\">棕色系</button> <button class=\"chip "+(color==="灰"?"on":"")+"\" data-ac=\"灰\">灰色系</button> ";
  h+="<span style=\"flex:1\"></span><span class=\"muted\">"+list.length+" 项</span><button class=\"btn\" type=\"button\" data-go=\"canvas\">打开自由画布</button></div>";
  h+="<div class=\"layout-split\"><div class=\"side\"><div class=\"muted\" style=\"padding:4px 8px\">集合</div><div class=\"list-item "+(!coll?"on":"")+"\" data-coll=\"\">全部素材 <span class=\"muted\" style=\"margin-left:auto\">"+S.assets.length+"</span></div><div class=\"list-item "+(coll==="cloth"?"on":"")+"\" data-coll=\"cloth\">服装参考</div><div class=\"list-item "+(coll==="eagle"?"on":"")+"\" data-coll=\"eagle\">Eagle 导入</div></div>";
  h+="<div class=\"center\" style=\"padding:10px\">"+(list.length?"<div class=\"grid-3\">"+list.map(a=>"<div class=\"card asset-card "+(S._assetSel===a.id?"sel":"")+"\" data-asset=\""+a.id+"\" style=\"cursor:pointer\"><img src=\""+GJ.thumbUrl(a.file)+"\" style=\"width:100%;height:150px;object-fit:cover;border-radius:6px\"/><h4 style=\"margin-top:8px\">"+a.name+"</h4><div class=\"muted\">"+a.source+" · "+a.tags.join(" / ")+"</div><div class=\"mini-stars\">"+starsTxt(st[a.id]||0)+"</div></div>").join("")+"</div>":"<div class=\"muted\" style=\"padding:30px;text-align:center\">没有符合条件的素材</div>")+"</div>";
  h+="<div class=\"insp\" id=\"asset-insp\"><div class=\"muted\">选择素材查看详情、星级与视觉分析</div></div></div>"; return h;
}
function assetInspHtml(a){
  const st=(S.assetStars||{})[a.id]||0; const tab=S._vaTab||"palette";
  let h="<h4>"+a.name+"</h4><img src=\""+GJ.photoUrl(a.file)+"\" id=\"asset-big\" style=\"width:100%;border-radius:6px;margin:8px 0;cursor:zoom-in\"/>";
  h+="<div class=\"kv\"><span>来源</span><b>"+a.source+(a.source==="Eagle"?" · Eagle 资料库":"")+"</b></div><div class=\"kv\"><span>标签</span><b>"+a.tags.join(" / ")+"</b></div><div class=\"kv\"><span>说明</span><b>"+a.analysis+"</b></div>";
  h+="<div class=\"field\" style=\"margin-top:8px\"><label>星级（点击设置，再点同星清除）</label><div class=\"star-pick\" id=\"asset-stars\">"+[1,2,3,4,5].map(i=>"<button type=\"button\" data-as=\""+i+"\" class=\""+(i<=st?"on":"")+"\">"+(i<=st?"★":"☆")+"</button>").join("")+" <span class=\"muted\" id=\"asset-stars-v\">"+st+" 星</span></div></div>";
  h+="<div class=\"va\"><div class=\"seg va-tabs\"><button type=\"button\" data-va=\"palette\" class=\""+(tab==="palette"?"on":"")+"\">配色</button><button type=\"button\" data-va=\"hist\" class=\""+(tab==="hist"?"on":"")+"\">直方图</button><button type=\"button\" data-va=\"tone\" class=\""+(tab==="tone"?"on":"")+"\">影调</button></div><div id=\"va-body\" class=\"va-body\"><span class=\"muted\">分析中…</span></div><p class=\"muted\" style=\"font-size:11px\">视觉分析只读图，不会修改图片；参考仿色在工具箱。</p></div>";
  h+="<button class=\"btn primary\" type=\"button\" id=\"to-canvas\" style=\"margin-top:8px\">放入自由画布</button> <button class=\"btn\" type=\"button\" id=\"link-shot\">关联分镜 06</button>";
  return h;
}
function analyzeImage(img){
  const c=document.createElement("canvas"); const w=c.width=96, hh=c.height=Math.max(1,Math.round(96*img.naturalHeight/img.naturalWidth));
  const ctx=c.getContext("2d"); ctx.drawImage(img,0,0,w,hh);
  const d=ctx.getImageData(0,0,w,hh).data; const px=[];
  const hist=[new Array(32).fill(0),new Array(32).fill(0),new Array(32).fill(0),new Array(32).fill(0)];
  for(let i=0;i<d.length;i+=4){ const r=d[i],g=d[i+1],b=d[i+2]; px.push([r,g,b]); const l=Math.round(.2126*r+.7152*g+.0722*b); hist[0][l>>3]++; hist[1][r>>3]++; hist[2][g>>3]++; hist[3][b>>3]++; }
  // simple palette: bucket by 4x4x4 and take most frequent
  const buckets={}; px.forEach(p=>{ const k=(p[0]>>6)+","+(p[1]>>6)+","+(p[2]>>6); const o=buckets[k]||(buckets[k]=[0,0,0,0]); o[0]+=p[0];o[1]+=p[1];o[2]+=p[2];o[3]++; });
  const pal=Object.values(buckets).sort((a,b)=>b[3]-a[3]).slice(0,6).map(o=>({rgb:[Math.round(o[0]/o[3]),Math.round(o[1]/o[3]),Math.round(o[2]/o[3])],pct:o[3]/px.length}));
  const lum=px.map(p=>.2126*p[0]+.7152*p[1]+.0722*p[2]); const mean=lum.reduce((a,b)=>a+b,0)/lum.length;
  const sd=Math.sqrt(lum.reduce((a,b)=>a+(b-mean)*(b-mean),0)/lum.length);
  const dark=lum.filter(x=>x<64).length/lum.length, bright=lum.filter(x=>x>192).length/lum.length;
  const sat=px.reduce((a,p)=>a+(Math.max(...p)-Math.min(...p)),0)/px.length;
  const warm=px.reduce((a,p)=>a+(p[0]-p[2]),0)/px.length;
  return {pal,hist,mean,sd,dark,bright,sat,warm};
}
function renderVA(a){
  const body=$("#va-body"); if(!body) return;
  const run=(r)=>{
    if(!r){ body.innerHTML="<span class=\"muted\">无法读取像素</span>"; return; }
    const tab=S._vaTab||"palette"; const hex=(c)=>"#"+c.map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
    if(tab==="palette"){
      body.innerHTML="<div class=\"palette\">"+r.pal.map(p=>"<button type=\"button\" class=\"sw\" data-hex=\""+hex(p.rgb)+"\" title=\"点击复制色值\"><i style=\"background:"+hex(p.rgb)+"\"></i><span>"+hex(p.rgb)+"</span><span class=\"muted\">"+Math.round(p.pct*100)+"%</span></button>").join("")+"</div>";
      $$(".sw",body).forEach(b=>b.onclick=()=>toast("主色 "+b.dataset.hex));
    } else if(tab==="hist"){
      const cols=["#cfcac1","#c07060","#7fae7a","#6f8fc0"]; const names=["亮度","红","绿","蓝"];
      body.innerHTML=names.map((n,k)=>{ const m=Math.max(...r.hist[k]); return "<div class=\"hv\"><span class=\"muted\">"+n+"</span><div class=\"hist\" style=\"height:40px;margin:0\">"+r.hist[k].map(v=>"<i style=\"height:"+Math.max(1,Math.round(v/m*34))+"px;background:"+cols[k]+"\"></i>").join("")+"</div></div>"; }).join("");
    } else {
      const key=r.mean<85?"低调（偏暗）":(r.mean>170?"高调（偏亮）":"中间调");
      const con=r.sd>60?"高对比":(r.sd<38?"低对比":"中等对比");
      body.innerHTML="<div class=\"kv\"><span>平均亮度</span><b>"+Math.round(r.mean)+" / 255 · "+key+"</b></div><div class=\"kv\"><span>反差</span><b>"+Math.round(r.sd)+" · "+con+"</b></div><div class=\"kv\"><span>暗部 / 亮部占比</span><b>"+Math.round(r.dark*100)+"% / "+Math.round(r.bright*100)+"%</b></div><div class=\"kv\"><span>色彩</span><b>"+(r.sat<25?"低饱和":"中高饱和")+" · "+(r.warm>8?"偏暖":(r.warm<-8?"偏冷":"中性"))+"</b></div>";
    }
  };
  const pre=(GJ.analysis||{})[a.file];
  if(pre){ run(pre); return; }
  const img=new Image(); img.onload=()=>{ try{ run(analyzeImage(img)); }catch(e){ run(null); } };
  img.src=GJ.photoUrl(a.file);
}
function bindAssets(){
  const apply=()=>{ S._assetQ=$("#asset-q").value; persist(); render(); };
  $("#asset-q").onchange=apply; $("#asset-q").onkeydown=e=>{ if(e.key==="Enter") apply(); };
  $$("[data-ac]").forEach(b=>b.onclick=()=>{ S._assetColor=b.dataset.ac; persist(); render(); });
  $$("[data-coll]").forEach(b=>b.onclick=()=>{ S._assetColl=b.dataset.coll; persist(); render(); });
  $$("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  const openAsset=(id)=>{
    const a=S.assets.find(x=>x.id===id); if(!a) return; S._assetSel=id; persist();
    $$("[data-asset]").forEach(x=>x.classList.toggle("sel",x.dataset.asset===id));
    $("#asset-insp").innerHTML=assetInspHtml(a);
    renderVA(a);
    $("#asset-big").onclick=()=>lightbox(GJ.photoUrl(a.file),null,a.name);
    $$("[data-va]").forEach(b=>b.onclick=()=>{ S._vaTab=b.dataset.va; persist(); $$("[data-va]").forEach(x=>x.classList.toggle("on",x===b)); renderVA(a); });
    $$("[data-as]").forEach(b=>b.onclick=()=>{ const n=+b.dataset.as; S.assetStars=S.assetStars||{}; S.assetStars[a.id]=(S.assetStars[a.id]===n?0:n); persist(); openAsset(a.id); const card=$("[data-asset=\""+a.id+"\"] .mini-stars"); if(card) card.textContent=starsTxt(S.assetStars[a.id]); toast("已保存星级："+S.assetStars[a.id]+" 星"); });
    $("#to-canvas").onclick=()=>{ S.canvasItems.push({id:"c"+Date.now(),assetId:a.id,file:a.file,name:a.name,shotId:""}); persist(); toast("已放入画布"); go("canvas"); };
    $("#link-shot").onclick=()=>{ S.canvasItems.push({id:"c"+Date.now(),assetId:a.id,file:a.file,name:a.name,shotId:"06"}); persist(); toast("已放入画布并关联分镜 06"); };
  };
  $$("[data-asset]").forEach(b=>b.onclick=()=>openAsset(b.dataset.asset));
  if(S._assetSel) openAsset(S._assetSel);
}

function viewCanvas(){
  let h="<div class=\"toolbar\"><strong>自由画布</strong><span style=\"flex:1\"></span><button class=\"btn\" type=\"button\" id=\"cv-save\">保存</button><button class=\"btn primary\" type=\"button\" id=\"cv-export\">模拟导出</button></div>";
  h+="<div class=\"layout-split cols-2L\"><div class=\"side\">"+S.assets.map(a=>"<div class=\"list-item\" data-add=\""+a.id+"\"><img class=\"thumb\" style=\"width:40px;height:40px\" src=\""+GJ.thumbUrl(a.file)+"\"/><span class=\"clip\">"+a.name+"</span></div>").join("")+"</div>";
  h+="<div class=\"center canvas-bg\" style=\"position:relative;background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:16px 16px\"><div style=\"position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:420px;height:520px;background:#3f3e3b;border:1px solid var(--line2)\">";
  h+=S.canvasItems.length?S.canvasItems.map((it,i)=>"<div data-ci=\""+it.id+"\" style=\"position:absolute;left:"+(40+i*24)+"px;top:"+(40+i*28)+"px;width:140px;border:1px solid rgba(255,255,255,.25);cursor:pointer\"><img src=\""+GJ.thumbUrl(it.file)+"\" style=\"width:100%\"/><div style=\"font-size:10px;padding:2px 4px;background:rgba(0,0,0,.5)\">"+it.name+(it.shotId?" · 镜"+it.shotId:"")+"</div></div>").join(""):"<div class=\"muted\" style=\"padding:20px;text-align:center\">从左侧添加参考</div>";
  h+="</div></div></div>"; return h;
}
function bindCanvas(){
  let sel=null;
  $$("[data-add]").forEach(b=>b.onclick=()=>{ const a=S.assets.find(x=>x.id===b.dataset.add); S.canvasItems.push({id:"c"+Date.now(),assetId:a.id,file:a.file,name:a.name,shotId:""}); persist(); render(); });
  $$("[data-ci]").forEach(b=>b.onclick=()=>{ sel=b.dataset.ci; toast("已选中 · 可用检查器关联分镜"); });
  $("#cv-save").onclick=()=>{ persist(); toast("画布已保存"); };
  $("#cv-export").onclick=()=>modal("模拟导出","<p>PNG / JPEG。PDF/CMYK <span class=\"tag-plan\">规划预览</span></p>",[{label:"取消"},{label:"导出 PNG",primary:true,fn:()=>toast("已模拟导出 collage-preview.png")}]);
}

function viewCalendar(){
  const days=["一","二","三","四","五","六","日"];
  const ev={5:"春夏预览片 · 交付",12:"秋冬型录 · 拍摄日",15:"秋冬型录 · 选片截止",18:"岚拾 · 精修交付",23:"冬装补拍（待定）"};
  const sel=S._calDay||12;
  let h="<div class=\"toolbar\"><strong>工作日历</strong><span class=\"chip\">2026-12</span><span style=\"flex:1\"></span><button class=\"btn primary\" type=\"button\" id=\"cal-to-plan\">进入今日策划</button></div>";
  h+="<div class=\"layout-split cols-2 cal-split\"><div class=\"center page-scroll\"><div class=\"cal-grid\">";
  days.forEach(d=>h+="<div class=\"muted cal-h\">"+d+"</div>");
  h+="<div></div>"; // Dec 1 2026 is Tuesday
  for(let i=1;i<=31;i++){
    const isToday=i===12;
    h+="<div class=\"cal-d "+(isToday?"today ":"")+(sel===i?"sel":"")+"\" data-day=\""+i+"\"><div class=\"n\">"+i+"</div>"+(ev[i]?"<div class=\"ev "+(i===5?"past":"")+"\">"+ev[i]+"</div>":"")+"</div>";
  }
  h+="</div><p class=\"muted\" style=\"margin-top:10px\">点击日期查看当天安排；12 日可进入当天通告。</p></div>";
  h+="<div class=\"insp cal-insp\"><h4>12 月 "+sel+" 日"+(sel===12?" · 今天":"")+"</h4>";
  if(sel===12){
    h+="<div class=\"kv\"><span>项目</span><b>"+S.project.name+"</b></div><div class=\"kv\"><span>场地</span><b>"+S.project.location+"</b></div><div class=\"sched\" style=\"margin-top:8px\">"+S.schedule.map(x=>"<div class=\"sr\"><span class=\"muted\">"+x.t+"</span><span>"+x.item+"</span></div>").join("")+"</div><h4 style=\"margin-top:12px\">当天人员</h4>"+S.team.map(t=>"<div class=\"kv\"><span>"+t.role+"</span><b>"+t.name+"</b></div>").join("")+"<button class=\"btn primary\" type=\"button\" id=\"cal-open-call\" style=\"margin-top:10px\">打开当天通告</button>";
  } else if(ev[sel]){
    h+="<p>"+ev[sel]+"</p><p class=\"muted\">样例日程。</p>"+(sel===5?"<button class=\"btn\" type=\"button\" id=\"cal-hist\">查看项目历史</button>":"");
  } else h+="<p class=\"muted\">当日无项目安排。</p>";
  h+="<h4 style=\"margin-top:14px\">本月项目</h4><div class=\"kv\"><span>12-05</span><b>春夏预览片 · 已交付</b></div><div class=\"kv\"><span>12-12</span><b>秋冬服装型录 · 拍摄中</b></div><div class=\"kv\"><span>12-18</span><b>秋冬服装型录 · 精修交付</b></div>";
  h+="</div></div>"; return h;
}
function bindCalendar(){
  const openCall=()=>{ S._planTab="callsheet"; persist(); go("planning"); toast("已进入当天通告"); };
  $("#cal-to-plan").onclick=openCall;
  const oc=$("#cal-open-call"); if(oc) oc.onclick=openCall;
  const ch=$("#cal-hist"); if(ch) ch.onclick=()=>{ go("workbench"); setTimeout(()=>{ const b=$("#wb-hi"); if(b) b.click(); },0); };
  $$("[data-day]").forEach(b=>b.onclick=()=>{ S._calDay=+b.dataset.day; persist(); render(); });
}

function viewPlanning(){
  const tabs=["overview","shots","refs","mood","lights","wardrobe","gear","crew","venue","callsheet","budget","docs"];
  const labels={overview:"项目概览",shots:"镜头清单",refs:"参考图",mood:"情绪板",lights:"灯位",wardrobe:"服化道",gear:"设备",crew:"人员",venue:"场地",callsheet:"当天时间表",budget:"预算",docs:"文档"};
  const tab=S._planTab||"callsheet";
  let h="<div class=\"toolbar\"><strong>策划中心 · "+S.project.name+"</strong><span style=\"flex:1\"></span><button class=\"btn primary\" type=\"button\" id=\"plan-export\">模拟导出</button></div>";
  h+="<div class=\"layout-split\" style=\"grid-template-columns:150px minmax(0,1fr) 260px\"><div class=\"side\">"+tabs.map(t=>"<div class=\"list-item "+(tab===t?"on":"")+"\" data-ptab=\""+t+"\">"+labels[t]+"</div>").join("")+"</div><div class=\"center\" style=\"padding:12px;overflow:auto\" id=\"plan-main\"></div><div class=\"insp\" id=\"plan-insp\"></div></div>";
  return h;
}
function planContent(tab){
  if(tab==="overview") return "<div class=\"card panel\"><h4>项目概览</h4><p>客户："+S.project.client+"</p><p>日期："+S.project.date+"</p><p>场地："+S.project.location+"</p><p>状态："+S.project.status+"</p><p>重点镜：06 衣领近景 · <strong>棕色翻领外套</strong>（驼色大衣）</p></div>";
  if(tab==="shots") return "<table class=\"table\" id=\"shot-table\"><thead><tr><th>镜号</th><th>名称</th><th>镜头</th><th>备注</th></tr></thead><tbody>"
    +S.shots.map(s=>"<tr data-shot=\""+s.id+"\" class=\""+(s.id==="06"?"sel":"")+"\"><td>"+s.id+"</td><td>"+s.name+"</td><td>"+s.lens+"</td><td>"+s.note+"</td></tr>").join("")+"</tbody></table>"
    +"<div class=\"card\" style=\"margin-top:10px\" id=\"shot-anno\"><h4>团队批注 · 镜 06</h4>"+(S.annotations["06"]||[]).map(a=>"<div style=\"margin:6px 0\"><strong>"+a.by+"</strong> <span class=\"muted\">"+a.at+"</span><div>"+a.text+"</div></div>").join("")
    +"<textarea id=\"anno-text\" rows=\"3\" placeholder=\"输入批注…\">"+(S._annoDraft||"")+"</textarea><button class=\"btn primary\" type=\"button\" id=\"anno-save\" style=\"margin-top:8px\">保存批注</button></div>";
  if(tab==="refs") return "<div class=\"grid-3\">"+S.assets.map(a=>"<div class=\"card\"><img src=\""+GJ.thumbUrl(a.file)+"\" style=\"width:100%;height:110px;object-fit:cover;border-radius:4px\"/><div>"+a.name+"</div></div>").join("")+"</div>";
  if(tab==="mood") return "<div class=\"grid-2\">"+S.assets.slice(0,4).map(a=>"<img src=\""+GJ.photoUrl(a.file)+"\" style=\"width:100%;border-radius:8px;height:180px;object-fit:cover\"/>").join("")+"</div><p class=\"muted\">情绪：暖棕大衣 · 中性棚感 · 质感优先</p>";
  if(tab==="lights") return "<table class=\"table\"><thead><tr><th>角色</th><th>器材</th><th>位置</th><th>功率</th></tr></thead><tbody>"+S.lights.map(l=>"<tr><td>"+l.name+"</td><td>"+l.gear+"</td><td>"+l.pos+"</td><td>"+l.power+"</td></tr>").join("")+"</tbody></table>";
  if(tab==="wardrobe"){
    return "<div class=\"grid-2\">"+S.wardrobe.map(w=>"<div class=\"card\" data-ward=\""+w.id+"\" style=\"cursor:pointer\"><img src=\""+GJ.thumbUrl(w.img)+"\" style=\"width:100%;height:160px;object-fit:cover;border-radius:6px\" alt=\""+w.name+"\"/><h4>"+w.name+"</h4><div class=\"muted\">"+w.type+" · "+w.color+"</div><div>"+w.note+(w.id==="w1"?" · 与样片 B 同一拍摄":"")+"</div></div>").join("")+"</div><p class=\"muted\">点击条目看大图；棕色翻领可切换原始尺寸纹理</p>";
  }
  if(tab==="gear") return "<ul>"+S.gear.map(g=>"<li>"+g+"</li>").join("")+"</ul>";
  if(tab==="crew") return "<table class=\"table\"><thead><tr><th>角色</th><th>姓名</th></tr></thead><tbody>"+S.team.map(t=>"<tr><td>"+t.role+"</td><td>"+t.name+"</td></tr>").join("")+"</tbody></table>";
  if(tab==="venue") return "<div class=\"card panel\"><h4>"+S.venue.name+"</h4><p>"+S.venue.address+"</p><p class=\"muted\">"+S.venue.note+"</p></div>";
  if(tab==="callsheet") return "<div class=\"card panel\"><h4>当天通告 · "+S.project.date+"</h4><table class=\"table\"><tbody>"+S.schedule.map(x=>"<tr><td>"+x.t+"</td><td>"+x.item+"</td></tr>").join("")+"</tbody></table>"
    +"<button class=\"btn primary\" type=\"button\" id=\"goto-06\">跳转 06 衣领近景</button></div>";
  if(tab==="budget") return "<table class=\"table\"><thead><tr><th>项目</th><th>金额</th></tr></thead><tbody>"+S.budget.map(b=>"<tr><td>"+b.item+"</td><td>¥ "+b.amount+"</td></tr>").join("")+"<tr><td><strong>合计</strong></td><td><strong>¥ "+S.budget.reduce((s,b)=>s+b.amount,0)+"</strong></td></tr></tbody></table>";
  if(tab==="docs") return "<div class=\"card panel\"><h4>通告文档</h4><textarea id=\"doc-edit\" rows=\"12\">"+S.doc.replace(/\\n/g,"\n")+"</textarea>"
    +"<div style=\"margin-top:8px;display:flex;gap:8px\"><button class=\"btn\" type=\"button\" id=\"doc-save\">保存</button><button class=\"btn\" type=\"button\" id=\"doc-preview\">预览</button><button class=\"btn primary\" type=\"button\" id=\"doc-export\">模拟导出 PDF</button></div><div id=\"doc-prev\" class=\"muted\" style=\"margin-top:8px\"></div></div>";
  return "<div class=\"muted\">板块内容</div>";
}
function bindPlanning(){
  const fill=()=>{
    $("#plan-main").innerHTML=planContent(S._planTab||"callsheet");
    $("#plan-insp").innerHTML="<h4>检查器</h4><div class=\"muted\">项目："+S.project.name+"</div><div class=\"card\" style=\"margin-top:8px\">关联样片与分镜在各模块共用。</div>";
    wirePlan();
  };
  $$("[data-ptab]").forEach(b=>b.onclick=()=>{ S._planTab=b.dataset.ptab; persist(); render(); });
  $("#plan-export").onclick=()=>modal("导出策划包","<p>将导出 .ptplan 示意包（文档+通告+服化道缩略图）。</p>",[{label:"取消"},{label:"模拟导出",primary:true,fn:()=>toast("已模拟导出 秋冬服装型录.ptplan")}]);
  fill();
}
function wirePlan(){
  const g06=$("#goto-06"); if(g06) g06.onclick=()=>{ S._planTab="shots"; S._focusShot="06"; persist(); render(); toast("镜头 06 · 衣领近景"); };
  $$("[data-shot]").forEach(b=>b.onclick=()=>{
    $$("[data-shot]").forEach(x=>x.classList.remove("sel")); b.classList.add("sel");
    if(b.dataset.shot==="06"){
      $("#plan-insp").innerHTML="<h4>镜 06 · 衣领近景</h4><p><strong>棕色翻领外套</strong>（驼色大衣，与样片 B 同一拍摄）</p><img src=\""+GJ.thumbUrl("W_camel_coat.jpg")+"\" style=\"width:100%;border-radius:6px\"/><button class=\"btn primary\" type=\"button\" id=\"open-ward\" style=\"margin-top:8px\">打开服化道外套</button>";
      $("#open-ward").onclick=()=>{ S._planTab="wardrobe"; persist(); render(); };
    }
  });
  const show06=()=>{
    const row=document.querySelector('[data-shot="06"]');
    if(row){ row.classList.add("sel"); }
    if($("#plan-insp") && (S._planTab||"callsheet")==="shots"){
      $("#plan-insp").innerHTML="<h4>镜 06 · 衣领近景</h4><p><strong>棕色翻领外套</strong>（驼色大衣，与样片 B 同一拍摄）</p><img src=\""+GJ.thumbUrl("W_camel_coat.jpg")+"\" style=\"width:100%;border-radius:6px\"/><button class=\"btn primary\" type=\"button\" id=\"open-ward\" style=\"margin-top:8px\">打开服化道外套</button>";
      const ow=$("#open-ward"); if(ow) ow.onclick=()=>{ S._planTab="wardrobe"; persist(); render(); };
    }
  };
  if((S._planTab||"")==="shots" || S._focusShot==="06") show06();
  const as=$("#anno-save"); if(as) as.onclick=()=>{ const t=$("#anno-text").value.trim(); if(!t){toast("请输入批注");return;} S.annotations["06"]=S.annotations["06"]||[]; S.annotations["06"].push({by:"KITAO",text:t,at:"刚刚"}); S._annoDraft=""; persist(); render(); toast("批注已保存，可读回"); };
  $$("[data-ward]").forEach(b=>b.onclick=()=>{
    const w=S.wardrobe.find(x=>x.id===b.dataset.ward);
    const detail=w.detail||w.img;
    S._wardOpen=w.id; persist();
    lightbox(GJ.photoUrl(w.img), w.texture?GJ.photoUrl(w.texture):null, w.name);
  });
  const ds=$("#doc-save"); if(ds) ds.onclick=()=>{ S.doc=$("#doc-edit").value; persist(); toast("文档已保存"); };
  const dp=$("#doc-preview"); if(dp) dp.onclick=()=>{ $("#doc-prev").innerHTML="<pre style=\"white-space:pre-wrap;color:var(--warm2)\">"+$("#doc-edit").value+"</pre>"; };
  const de=$("#doc-export"); if(de) de.onclick=()=>toast("已模拟导出通告 PDF");
}

function viewWorkflow(){
  const minStar=S._wfStar||0; const flag=S._wfFlag||"";
  let list=S.photos.filter(p=>p.shot && p.stars>=minStar && (!flag || p.flag===flag));
  let h="<div class=\"toolbar\"><strong>归片工作区</strong> ";
  for(let i=0;i<=5;i++) h+="<button class=\"chip "+(minStar===i?"on":"")+"\" data-wfstar=\""+i+"\">"+i+"★+</button> ";
  h+="<button class=\"chip "+(flag==="pick"?"on":"")+"\" data-wfflag=\"pick\">精选</button> <button class=\"chip "+(!flag?"on":"")+"\" data-wfflag=\"\">全部</button>";
  h+="<span style=\"flex:1\"></span><button class=\"btn\" type=\"button\" id=\"wf-compare\">比较两张</button><button class=\"btn primary\" type=\"button\" id=\"wf-dark\">带入暗室</button></div>";
  h+="<div class=\"layout-split cols-2\"><div class=\"center\" style=\"padding:10px\"><div class=\"grid-3\">";
  h+=list.map(p=>"<div class=\"card\" data-wfp=\""+p.id+"\" style=\"cursor:pointer;outline:"+(S.currentPhoto===p.id?"1px solid var(--accent)":"none")+"\"><img src=\""+GJ.thumbUrl(p.file)+"\" style=\"width:100%;height:140px;object-fit:cover;border-radius:6px\"/><div>"+p.name+"</div><div>"+"★".repeat(p.stars)+" "+(p.flag||"")+"</div></div>").join("");
  h+="</div></div><div class=\"insp\" id=\"wf-insp\"><div class=\"muted\">选择照片：放大 / 评级 / 标记</div></div></div>"; return h;
}
function bindWorkflow(){
  $$("[data-wfstar]").forEach(b=>b.onclick=()=>{ S._wfStar=+b.dataset.wfstar; persist(); render(); });
  $$("[data-wfflag]").forEach(b=>b.onclick=()=>{ S._wfFlag=b.dataset.wfflag; persist(); render(); });
  $$("[data-wfp]").forEach(b=>b.onclick=()=>{
    const p=photo(b.dataset.wfp); S.currentPhoto=p.id; persist();
    $("#wf-insp").innerHTML="<h4>"+p.name+"</h4><img src=\""+GJ.photoUrl(p.file)+"\" style=\"width:100%;border-radius:6px;cursor:zoom-in\" id=\"wf-zoom\"/><div style=\"margin-top:8px\">评级："+[1,2,3,4,5].map(i=>"<button type=\"button\" data-rs=\""+i+"\" style=\"color:#f0d78c\">"+(i<=p.stars?"★":"☆")+"</button>").join("")+"</div>"
      +"<div style=\"margin-top:8px\"><button class=\"btn\" type=\"button\" id=\"wf-flag\">"+(p.flag==="pick"?"取消精选":"标记精选")+"</button></div>";
    $("#wf-zoom").onclick=()=>lightbox(GJ.photoUrl(p.file), p.texture?GJ.photoUrl(p.texture):null);
    $$("[data-rs]").forEach(x=>x.onclick=()=>{ p.stars=+x.dataset.rs; persist(); render(); toast("已评 "+p.stars+" 星"); });
    $("#wf-flag").onclick=()=>{ p.flag=p.flag==="pick"?"":"pick"; persist(); render(); };
  });
  $("#wf-compare").onclick=()=>{
    const picks=S.photos.filter(p=>p.shot).slice(0,2);
    modal("比较两张","<div class=\"compare-grid\" style=\"height:360px\">"+picks.map(p=>"<div style=\"background:#111;display:flex;align-items:center;justify-content:center\"><img src=\""+GJ.photoUrl(p.file)+"\" style=\"max-height:100%;max-width:100%;object-fit:contain\"/><div>").join("")+"</div>",[{label:"关闭"}]);
  };
  $("#wf-dark").onclick=()=>{ if(!S.currentPhoto) S.currentPhoto=(S.photos.find(p=>p.shot)||S.photos[0]).id; persist(); go("darkroom"); };
}

function viewShoot(){
  const seg=S.routeSeg||"tether";
  let h="<div class=\"toolbar\"><strong>拍摄 · 选片</strong><div class=\"seg\">";
  h+="<button type=\"button\" class=\""+(seg==="tether"?"on":"")+"\" data-seg=\"tether\">联机拍摄</button>";
  h+="<button type=\"button\" class=\""+(seg==="select"?"on":"")+"\" data-seg=\"select\">在线选片</button>";
  h+="<button type=\"button\" class=\""+(seg==="delivery"?"on":"")+"\" data-seg=\"delivery\">交付</button></div><span style=\"flex:1\"></span>";
  if(seg==="tether") h+="<button class=\"btn primary\" type=\"button\" id=\"shutter\">模拟快门</button>";
  if(seg==="select") h+="<div class=\"seg\"><button type=\"button\" class=\""+((S._selRole||"photographer")==="photographer"?"on":"")+"\" data-role=\"photographer\">摄影师</button><button type=\"button\" class=\""+(S._selRole==="client"?"on":"")+"\" data-role=\"client\">客户</button></div> <button class=\"btn primary\" type=\"button\" id=\"send-b\">送出 B 亮版</button> <button class=\"btn\" type=\"button\" id=\"client-confirm\">客户确认</button>";
  h+="</div>";
  if(seg==="tether"){
    const tp=S.tetherView?GJ.getPhoto(S,S.tetherView):null;
    h+=`<div class="layout-split cols-2" style="flex:1"><div class="center dark-canvas tether-stage" id="tether-stage">${tp?'<img id="tether-img" src="'+GJ.photoUrl(tp.file)+'" alt=""/><div class="tether-cap">'+tp.name+' · '+'★'.repeat(tp.stars||0)+'</div>':'<div class="muted">点击「模拟快门」拍摄，照片进入胶片条</div>'}</div>`;
    h+=`<div class="insp"><h4>联机状态</h4><p class="muted">无真实相机 · 模拟联机</p><div class="kv"><span>已拍</span><b>${S.photos.filter(p=>p.shot).length} 张</b></div><div class="kv"><span>当前显示</span><b>${tp?tp.name:"—"}</b></div><div class="kv"><span>待拍池</span><b>${S.photos.filter(p=>!p.shot).map(p=>p.name).join("、")||"补拍池"}</b></div><p class="muted" style="margin-top:8px">点胶片条中的照片，中央切换到该张。</p>${tp?'<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn" type="button" id="tether-cull">去归片评级</button><button class="btn" type="button" id="tether-dr">带入暗室</button></div>':""}</div></div>`+filmHtml();
  } else if(seg==="select"){
    h+="<div class=\"page-scroll\" id=\"sel-body\"></div>";
  } else {
    h+="<div class=\"page-scroll\" id=\"del-body\"></div>";
  }
  return h;
}
function bindShoot(){
  $$("[data-seg]").forEach(b=>b.onclick=()=>{ S.routeSeg=b.dataset.seg; persist(); render(); });
  const shutter=$("#shutter");
  if(shutter) shutter.onclick=()=>{
    let p=S.photos.find(x=>!x.shot);
    if(p){ p.shot=true; p.stars=Math.max(p.stars,1); }
    else {
      const base=photo("pI")||photo("pA");
      const nid="pT"+Date.now();
      S.photos.push({id:nid,file:base.file,name:"联机 "+((S.filmstripExtra||[]).length+1),orient:base.orient,stars:0,flag:"",shot:true,shotId:"",wardrobe:"w1",variants:[{id:"v"+nid,name:"原片",edits:{exp:0,temp:0,tint:0,con:0,hi:0,sh:0,sat:0},main:true}],mainVariant:"v"+nid});
      S.filmstripExtra=S.filmstripExtra||[]; S.filmstripExtra.push(nid); p=photo(nid);
    }
    S.currentPhoto=p.id; persist();
    S.tetherView=p.id;
    toast("已拍摄 "+p.name+"，进入胶片条"); render();
  };
  $$("[data-fp]").forEach(b=>b.onclick=()=>{ S.currentPhoto=b.dataset.fp; if((S.routeSeg||"tether")==="tether") S.tetherView=b.dataset.fp; persist(); render(); });
  const tc=$("#tether-cull"); if(tc) tc.onclick=()=>go("workflow");
  const td=$("#tether-dr"); if(td) td.onclick=()=>{ if(S.tetherView) S.currentPhoto=S.tetherView; persist(); go("darkroom"); };
  $$("[data-role]").forEach(b=>b.onclick=()=>{ S._selRole=b.dataset.role; persist(); render(); });
  const role=S._selRole||"photographer";
  const body=$("#sel-body");
  if(body){
    const b=photo("pB"); const v=mainV(b);
    if(role==="photographer"){
      body.innerHTML="<div class=\"card panel\"><h4>送选准备 · 照片 B</h4><img src=\""+GJ.photoUrl(b.file)+"\" style=\"max-height:360px;margin:8px auto;filter:"+GJ.cssFilter(v.edits)+"\"/><p>当前主变体："+v.name+" · 曝光 "+(v.edits.exp||0)+"</p><p class=\"muted\">建议先在暗室调亮，再送出亮版快照。</p></div>";
    } else {
      const sent=S.selection.sent; const frozen=S.selection.frozenDelivery;
      const show=frozen||sent;
      body.innerHTML="<div class=\"card panel\"><h4>客户选片</h4>"+(show?"<img id=\"client-view-img\" src=\""+GJ.photoUrl(b.file)+"\" style=\"max-height:360px;filter:"+GJ.cssFilter(show.edits)+"\"/><p>"+show.label+"</p><label><input type=\"checkbox\" id=\"pick-b\" "+(S.selection.clientPicks.includes("pB")||S.selection.confirmed?"checked":"")+" "+(S.selection.confirmed?"disabled":"")+"/> 勾选 B</label>":"<p class=\"muted\">摄影师尚未送选</p>")
        +(S.selection.confirmed?"<p style=\"color:var(--ok)\">已确认 · 交付版本已冻结</p>":"")+"</div>";
      const cb=$("#pick-b"); if(cb && !S.selection.confirmed) cb.onchange=()=>{ S.selection.clientPicks=cb.checked?["pB"]:[]; persist(); };
    }
  }
  const send=$("#send-b"); if(send) send.onclick=()=>{
    const b=photo("pB"); const v=mainV(b);
    const snap={photoId:"pB",variantId:v.id,edits:JSON.parse(JSON.stringify(v.edits)),label:"B · 送选亮版快照"};
    S.selection.sent=snap; S._selRole="client"; persist(); render(); toast("已送出 B 亮版给客户");
  };
  const conf=$("#client-confirm"); if(conf) conf.onclick=()=>{
    if(!S.selection.sent){ toast("尚未收到送选"); return; }
    if(!S.selection.clientPicks.includes("pB")){ toast("请先勾选 B"); return; }
    S.selection.confirmed=true;
    S.selection.frozenDelivery=JSON.parse(JSON.stringify(S.selection.sent));
    S.selection.receipt={id:"R-2612-01",at:new Date().toLocaleString("zh-CN",{hour12:false}),items:["B · 确认亮版"],formats:["JPEG","TIFF16"]};
    S.history[1].delivery="已交付 · 回执 #R-2612-01";
    persist(); toast("客户已确认，交付版本已冻结"); render();
  };
  const del=$("#del-body");
  if(del){
    const fr=S.selection.frozenDelivery; const rec=S.selection.receipt; const b=photo("pB"); const live=mainV(b);
    del.innerHTML="<div class=\"grid-2\"><div class=\"card panel\"><h4>客户交付（冻结）</h4>"+(fr?"<img id=\"frozen-img\" src=\""+GJ.photoUrl(b.file)+"\" style=\"display:block;margin:0 auto;max-height:380px;max-width:100%;width:auto;object-fit:contain;background:#111;filter:"+GJ.cssFilter(fr.edits)+"\" data-exp=\""+fr.edits.exp+"\"/><p>"+fr.label+" · exp "+fr.edits.exp+"</p>":"<p class=\"muted\">尚无确认</p>")+"</div>"
      +"<div class=\"card panel\"><h4>摄影师当前主版本</h4><img id=\"live-img\" src=\""+GJ.photoUrl(b.file)+"\" style=\"display:block;margin:0 auto;max-height:380px;max-width:100%;width:auto;object-fit:contain;background:#111;filter:"+GJ.cssFilter(live.edits)+"\" data-exp=\""+(live.edits.exp||0)+"\"/><p>exp "+(live.edits.exp||0)+" "+(fr && fr.edits.exp!==live.edits.exp?"· 已与客户版不同":"")+"</p></div></div>"
      +"<div class=\"card panel\" style=\"margin-top:12px\"><h4>导出</h4><button class=\"btn\" type=\"button\" id=\"exp-jpg\">JPEG 导出…</button> <button class=\"btn\" type=\"button\" id=\"exp-tif\">TIFF16 导出…</button></div>"
      +"<div class=\"card panel\" style=\"margin-top:12px\" id=\"receipt-box\"><h4>模拟回执</h4>"+(rec?"<p>回执号 "+rec.id+"</p><p>时间 "+rec.at+"</p><p>内容："+rec.items.join("、")+"</p><p>格式："+rec.formats.join(" / ")+"</p>":"<p class=\"muted\">确认选片后生成</p>")+"</div>";
    const ej=$("#exp-jpg"); if(ej) ej.onclick=()=>modal("JPEG 导出","<div class=\"field\"><label>质量</label><input type=\"range\" min=\"60\" max=\"100\" value=\"92\"/></div><div class=\"field\"><label>色彩空间</label><select><option>sRGB</option><option>Display P3</option></select></div>",[{label:"取消"},{label:"开始导出",primary:true,fn:()=>toast("已模拟导出 JPEG")}]);
    const et=$("#exp-tif"); if(et) et.onclick=()=>modal("TIFF16 导出","<div class=\"field\"><label>位深</label><div>16-bit</div></div><div class=\"field\"><label>压缩</label><select><option>无</option><option>LZW</option></select></div>",[{label:"取消"},{label:"开始导出",primary:true,fn:()=>toast("已模拟导出 TIFF16")}]);
  }
}

function viewDarkroom(){
  const p=photo(S.currentPhoto); const v=mainV(p); const ed=v.edits;
  const lt=S._ltOpen;
  let h="<div class=\"dr-root\" id=\"dr-root\">";
  h+="<div class=\"toolbar\"><strong>暗室 Color Studio</strong> <div class=\"seg\"><button type=\"button\" class=\"on\">简易</button><button type=\"button\">专业 <span class=\"tag-plan\">规划预览</span></button></div>";
  h+="<button class=\"btn\" type=\"button\" id=\"dr-before\" title=\"按住看原图\">原图对比</button>";
  h+="<button class=\"btn\" type=\"button\" id=\"dr-newvar\">新建变体</button>";
  h+="<button class=\"btn\" type=\"button\" id=\"dr-sync\">所选同步</button>";
  h+="<div class=\"drop\" id=\"cmp-drop\"><button class=\"btn\" type=\"button\" id=\"dr-compare\">比较 ▾</button></div>";
  h+="<button class=\"btn\" type=\"button\" id=\"dr-film\">创意胶片 <span class=\"tag-exp\">实验</span></button>";
  h+="<span style=\"flex:1\"></span><button class=\"btn primary\" type=\"button\" id=\"dr-export\">模拟导出</button></div>";
  h+="<div class=\"dr-body\">";
  h+="<div class=\"dr-canvas\" id=\"dr-stage\">";
  if(lt){
    const bg=S.lighttable.lit?"lit":"";
    h+="<div class=\"lt-overlay "+bg+"\" id=\"lt-overlay\"><div class=\"lt-bar\"><strong>灯箱观片</strong><button class=\"btn\" type=\"button\" id=\"lt-lit\">"+(S.lighttable.lit?"关灯":"开灯")+"</button><button class=\"btn\" type=\"button\" id=\"lt-back\">返回暗室</button><span style=\"flex:1\"></span><span class=\"muted\">固定变体快照 · 不随源编辑偷偷改变</span></div><div class=\"lt-stage\">";
    if(!S.lighttable.items.length) h+="<div class=\"muted\" style=\"color:#555\">灯箱为空。用「比较 ▾ → 灯箱观片」或胶片条右键固定变体。</div>";
    h+=S.lighttable.items.map((it,i)=>"<div class=\"lt-card\" data-lti=\""+i+"\"><img src=\""+GJ.photoUrl(it.file)+"\" style=\"filter:"+GJ.cssFilter(it.edits)+"\"/><div style=\"font-size:11px;margin-top:4px\">"+it.name+"</div></div>").join("");
    h+="</div></div>";
  } else {
    h+="<img id=\"dr-img\" src=\""+GJ.photoUrl(p.file)+"\" style=\"filter:"+GJ.cssFilter(ed)+"\" alt=\"\"/><div id=\"srgb-hint\" class=\"srgb-clip\" style=\"display:none;background:repeating-linear-gradient(45deg,rgba(255,0,0,.25),rgba(255,0,0,.25) 8px,rgba(0,255,255,.2) 8px,rgba(0,255,255,.2) 16px)\"></div>";
  }
  h+="</div>";
  h+="<div class=\"dr-insp\" id=\"dr-insp\"><div class=\"hist\" id=\"hist\">"+Array.from({length:32},(_,i)=>"<i style=\"height:"+(18+Math.abs(Math.sin(i/3))*30)+"px\"></i>").join("")+"</div>";
  h+="<div class=\"field\"><label>曝光 <span id=\"v-exp\">"+(ed.exp||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.exp||0)+"\" id=\"sl-exp\" title=\"Alt 拖动显示 sRGB 裁切\"/></div>";
  h+="<div class=\"field\"><label>色温 <span id=\"v-temp\">"+(ed.temp||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.temp||0)+"\" id=\"sl-temp\"/></div>";
  h+="<div class=\"field\"><label>色调 <span id=\"v-tint\">"+(ed.tint||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.tint||0)+"\" id=\"sl-tint\"/></div>";
  h+="<div class=\"field\"><label>对比度 <span id=\"v-con\">"+(ed.con||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.con||0)+"\" id=\"sl-con\"/></div>";
  h+="<div class=\"field\"><label>高光 <span id=\"v-hi\">"+(ed.hi||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.hi||0)+"\" id=\"sl-hi\"/></div>";
  h+="<div class=\"field\"><label>阴影 <span id=\"v-sh\">"+(ed.sh||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.sh||0)+"\" id=\"sl-sh\"/></div>";
  h+="<div class=\"field\"><label>饱和度 <span id=\"v-sat\">"+(ed.sat||0)+"</span></label><input type=\"range\" min=\"-100\" max=\"100\" value=\""+(ed.sat||0)+"\" id=\"sl-sat\"/></div>";
  h+="<div class=\"field\"><label>裁切</label><select id=\"crop\"><option>自由</option><option>2:3</option><option>4:5</option><option>1:1</option></select></div>";
  h+="<h4>变体</h4>"+p.variants.map(x=>"<div class=\"list-item "+(x.id===p.mainVariant?"on":"")+"\" data-var=\""+x.id+"\">"+x.name+(x.main?" · 主":"")+" · exp "+(x.edits.exp||0)+"</div>").join("");
  h+="<p class=\"muted\" style=\"margin-top:10px;font-size:11px\">Alt + 拖曝光 = sRGB 输出通道裁切提示</p>";
  h+="</div></div>";
  h+=filmHtml();
  h+="</div>";
  return h;
}
function pinToLighttable(p){
  const v=mainV(p);
  S.lighttable.items.push({photoId:p.id,variantId:v.id,edits:JSON.parse(JSON.stringify(v.edits)),file:p.file,name:p.name+" · "+v.name});
  persist();
}
function bindDarkroom(){
  const p=photo(S.currentPhoto);
  const apply=()=>{ const v=mainV(p); const img=$("#dr-img"); if(img) img.style.filter=GJ.cssFilter(v.edits); persist(); };
  const bindSl=(id,key,label)=>{
    const el=$(id); if(!el) return;
    el.oninput=()=>{ const v=mainV(p); v.edits[key]=+el.value; const lab=$(label); if(lab) lab.textContent=el.value; apply(); };
    el.addEventListener("pointerdown",(e)=>{ if(key==="exp" && e.altKey){ const h=$("#srgb-hint"); if(h) h.style.display="block"; toast("sRGB 输出通道裁切提示"); }});
    el.addEventListener("pointerup",()=>{ const h=$("#srgb-hint"); if(h) h.style.display="none"; });
    el.addEventListener("pointercancel",()=>{ const h=$("#srgb-hint"); if(h) h.style.display="none"; });
  };
  bindSl("#sl-exp","exp","#v-exp"); bindSl("#sl-temp","temp","#v-temp"); bindSl("#sl-tint","tint","#v-tint");
  bindSl("#sl-con","con","#v-con"); bindSl("#sl-hi","hi","#v-hi"); bindSl("#sl-sh","sh","#v-sh"); bindSl("#sl-sat","sat","#v-sat");
  const bi=$("#dr-before");
  if(bi){ bi.onpointerdown=()=>{ const img=$("#dr-img"); if(img) img.style.filter="none"; };
    bi.onpointerup=bi.onpointerleave=()=>apply(); }
  $("#dr-newvar").onclick=()=>{ const v=mainV(p); const id="v"+Date.now(); p.variants.push({id,name:"变体 "+p.variants.length,edits:JSON.parse(JSON.stringify(v.edits)),main:false}); p.mainVariant=id; persist(); render(); toast("已创建变体"); };
  $$("[data-var]").forEach(b=>b.onclick=()=>{ p.mainVariant=b.dataset.var; p.variants.forEach(x=>x.main=(x.id===p.mainVariant)); persist(); render(); });
  $("#dr-sync").onclick=()=>toast("已将当前调整标记为可同步到所选（演示）");
  $("#dr-compare").onclick=(e)=>{
    e.stopPropagation();
    const old=$(".ctx-menu"); if(old) old.remove();
    const m=document.createElement("div"); m.className="ctx-menu";
    const r=$("#dr-compare").getBoundingClientRect();
    m.style.left=r.left+"px"; m.style.top=(r.bottom+4)+"px";
    m.innerHTML="<button type=\"button\" id=\"cm-lt\">灯箱观片（固定变体）</button><button type=\"button\" id=\"cm-side\">左右比较</button>";
    document.body.appendChild(m);
    $("#cm-lt").onclick=()=>{ pinToLighttable(p); S._ltOpen=true; persist(); m.remove(); render(); toast("已固定变体到灯箱"); };
    $("#cm-side").onclick=()=>{ m.remove(); toast("左右比较：请在归片工作区使用「比较两张」"); };
    setTimeout(()=>document.addEventListener("click",()=>m.remove(),{once:true}),0);
  };
  $("#dr-film").onclick=()=>{
    modal("创意胶片生成","<p>源："+p.name+" · "+mainV(p).name+"</p><select id=\"film-style\"><option>Portra 暖调近似</option><option>经典正片近似</option><option>高对比黑白</option></select><p class=\"muted\">SpektraLab 负片印相 <span class=\"tag-plan\">研究中 · 不可用</span></p>",[
      {label:"取消"},{label:"生成新变体",primary:true,fn:()=>{
        S.filmJobs.push({id:"fj"+Date.now(),status:"running",photoId:p.id});
        toast("生成任务：准备中…");
        setTimeout(()=>{ const job=S.filmJobs[S.filmJobs.length-1]; job.status="done"; const id="vF"+Date.now(); const v=mainV(p); p.variants.push({id,name:"胶片结果",edits:Object.assign({},v.edits,{sat:20,con:10,temp:15}),main:false}); p.mainVariant=id; pinToLighttable(p); persist(); toast("生成完成 · 已加入灯箱"); render(); }, 900);
      }}
    ]);
  };
  $("#dr-export").onclick=()=>modal("模拟导出","<p>默认使用主变体</p>",[{label:"取消"},{label:"导出",primary:true,fn:()=>toast("已模拟导出主变体")}]);
  $$("[data-fp]").forEach(b=>{
    b.onclick=()=>{ S.currentPhoto=b.dataset.fp; persist(); render(); };
    b.oncontextmenu=(e)=>{
      e.preventDefault();
      const old=$(".ctx-menu"); if(old) old.remove();
      const m=document.createElement("div"); m.className="ctx-menu";
      m.style.left=e.clientX+"px"; m.style.top=e.clientY+"px";
      m.innerHTML="<button type=\"button\" id=\"cm-pin\">固定到灯箱观片</button><button type=\"button\" id=\"cm-open\">在暗室打开</button>";
      document.body.appendChild(m);
      $("#cm-pin").onclick=()=>{ const ph=photo(b.dataset.fp); pinToLighttable(ph); S._ltOpen=true; persist(); m.remove(); render(); toast("已固定变体"); };
      $("#cm-open").onclick=()=>{ S.currentPhoto=b.dataset.fp; S._ltOpen=false; persist(); m.remove(); render(); };
      setTimeout(()=>document.addEventListener("click",()=>m.remove(),{once:true}),0);
    };
  });
  const ltBack=$("#lt-back"); if(ltBack) ltBack.onclick=()=>{ S._ltOpen=false; persist(); render(); };
  const ltLit=$("#lt-lit"); if(ltLit) ltLit.onclick=()=>{ S.lighttable.lit=!S.lighttable.lit; persist(); render(); };
}

function viewFinance(){
  const sum=S.finance.reduce((s,x)=>s+x.amount,0);
  const inc=S.finance.filter(f=>f.amount>0).reduce((s,x)=>s+x.amount,0);
  const out=-S.finance.filter(f=>f.amount<0).reduce((s,x)=>s+x.amount,0);
  const bud=S.budget.reduce((s,b)=>s+b.amount,0);
  const contract=16000;
  let h="<div class=\"toolbar\"><strong>摄影收支</strong><span style=\"flex:1\"></span><button class=\"btn\" type=\"button\" id=\"fin-add\">记一笔…</button></div><div class=\"page-scroll\">";
  h+="<div class=\"fin-sum\"><div><span class=\"muted\">收入</span><div class=\"kpi\">¥ "+inc+"</div></div><div><span class=\"muted\">支出</span><div class=\"kpi\">¥ "+out+"</div></div><div><span class=\"muted\">结余</span><div class=\"kpi\">¥ "+sum+"</div></div><div><span class=\"muted\">待收尾款</span><div class=\"kpi\">¥ "+(contract-inc)+"</div></div></div>";
  h+="<div class=\"card panel\" style=\"padding:0\"><table class=\"table\"><thead><tr><th>日期</th><th>类型</th><th>项目</th><th>关联项目</th><th style=\"text-align:right\">金额</th></tr></thead><tbody>"
    +S.finance.map(f=>"<tr><td>"+f.date+"</td><td>"+f.type+"</td><td>"+f.item+"</td><td class=\"muted\">秋冬服装型录</td><td style=\"text-align:right;"+(f.amount<0?"color:var(--danger)":"color:var(--ok)")+"\">"+(f.amount>0?"+":"")+f.amount+"</td></tr>").join("")+"</tbody></table></div>";
  h+="<div class=\"grid-2\" style=\"margin-top:12px\"><div class=\"card panel\"><h4>预算执行 · 秋冬服装型录</h4><table class=\"table\"><thead><tr><th>预算项</th><th style=\"text-align:right\">预算</th><th>状态</th></tr></thead><tbody>"
    +S.budget.map(b=>"<tr><td>"+b.item+"</td><td style=\"text-align:right\">¥ "+b.amount+"</td><td class=\"muted\">"+(b.item==="摄影棚租金"?"已预付 ¥ 1600":(b.item==="造型"?"已付 ¥ 1200":"待结算"))+"</td></tr>").join("")
    +"<tr><td><strong>合计</strong></td><td style=\"text-align:right\"><strong>¥ "+bud+"</strong></td><td class=\"muted\">已支出 ¥ "+out+"</td></tr></tbody></table><div class=\"bar\" style=\"margin-top:8px\"><i style=\"width:"+Math.round(out/bud*100)+"%\"></i></div></div>";
  h+="<div class=\"card panel\"><h4>应收 · 按项目</h4><table class=\"table\"><thead><tr><th>项目</th><th>合同额</th><th>已收</th><th>状态</th></tr></thead><tbody><tr><td>秋冬服装型录</td><td>¥ "+contract+"</td><td>¥ "+inc+"</td><td class=\"muted\">尾款交付后结算</td></tr><tr><td>春夏预览片</td><td>¥ 6000</td><td>¥ 6000</td><td class=\"muted\">已结清 · 回执 #R-2406</td></tr></tbody></table><button class=\"btn\" type=\"button\" data-go=\"planning\" style=\"margin-top:8px\">查看策划预算</button></div></div>";
  h+="</div>"; return h;
}
function bindFinance(){
  $$("[data-go]").forEach(b=>b.onclick=()=>{ if(b.dataset.go==="planning") S._planTab="budget"; go(b.dataset.go); });
  $("#fin-add").onclick=()=>modal("记一笔","<div class=\"field\"><label>类型</label><select id=\"fin-type\"><option>支出</option><option>收入</option></select></div><div class=\"field\"><label>项目</label><input class=\"input\" id=\"fin-item\" value=\"道具租赁\"/></div><div class=\"field\"><label>金额</label><input class=\"input\" id=\"fin-amt\" type=\"number\" value=\"300\"/></div>",[{label:"取消"},{label:"保存",primary:true,fn:()=>{ const t=$("#fin-type").value; const amt=Math.abs(+$("#fin-amt").value||0); S.finance.push({date:"2026-12-12",type:t,item:$("#fin-item").value||"未命名",amount:t==="支出"?-amt:amt}); persist(); render(); toast("已记账"); }}]);
}

const TOOLS=[
  {id:"color",name:"色彩资料夹",desc:"LUT / 预设"},
  {id:"rename",name:"重命名工具",desc:"批量规则"},
  {id:"meta",name:"元数据模板",desc:"IPTC 写入"},
  {id:"match",name:"参考仿色",desc:"参考 → 批量目标 → 手调"},
  {id:"frame",name:"即时胶片相框库",desc:"联名系列",plan:true},
  {id:"disk",name:"磁盘清理",desc:"代理与缓存"},
  {id:"diag",name:"开发者诊断",desc:"F9 标注层"}
];
function toolPanel(id){
  const T=S.tools||(S.tools={});
  if(id==="color"){
    const list=T.luts||[{n:"秋冬暖棕 · 胶片",k:"暖"},{n:"棚拍中性灰",k:"中性"},{n:"低饱和冷调",k:"冷"}];
    return "<h3>色彩资料夹</h3><p class=\"muted\">管理 LUT 与调色预设，可应用到暗室当前照片的新变体（模拟）。</p><table class=\"table\"><thead><tr><th>名称</th><th>色调</th><th></th></tr></thead><tbody>"+list.map((l,i)=>"<tr><td>"+l.n+"</td><td>"+l.k+"</td><td><button class=\"btn\" type=\"button\" data-lut=\""+i+"\">应用到当前照片</button></td></tr>").join("")+"</tbody></table><div style=\"display:flex;gap:6px;margin-top:10px\"><input class=\"input\" id=\"lut-new\" placeholder=\"新预设名称\"/><button class=\"btn\" type=\"button\" id=\"lut-add\">添加预设</button><button class=\"btn\" type=\"button\" id=\"lut-import\">导入 .cube…</button></div>";
  }
  if(id==="rename"){
    const rule=T.renameRule||"LS_{镜号}_{序号}";
    return "<h3>重命名工具</h3><div class=\"field\"><label>命名规则</label><input class=\"input\" id=\"rn-rule\" value=\""+rule+"\"/></div><button class=\"btn\" type=\"button\" id=\"rn-prev\">预览结果</button> <button class=\"btn primary\" type=\"button\" id=\"rn-save\">保存规则</button><table class=\"table\" id=\"rn-table\" style=\"margin-top:10px\"><thead><tr><th>原文件</th><th>新文件名（预览）</th></tr></thead><tbody>"+S.photos.filter(p=>p.shot).map((p,i)=>"<tr><td class=\"muted\">"+p.file+"</td><td>"+rule.replace("{镜号}",p.shotId||"00").replace("{序号}",String(i+1).padStart(3,"0"))+".jpg</td></tr>").join("")+"</tbody></table><p class=\"muted\">演示只预览，不改动本地文件。</p>";
  }
  if(id==="meta"){
    const m=T.meta||{creator:"KITAO",credit:"岚拾服饰 · 秋冬服装型录",rights:"© 2026 岚拾服饰"};
    return "<h3>元数据模板</h3><div class=\"field\"><label>创作者</label><input class=\"input\" id=\"mt-creator\" value=\""+m.creator+"\"/></div><div class=\"field\"><label>署名</label><input class=\"input\" id=\"mt-credit\" value=\""+m.credit+"\"/></div><div class=\"field\"><label>版权</label><input class=\"input\" id=\"mt-rights\" value=\""+m.rights+"\"/></div><button class=\"btn primary\" type=\"button\" id=\"mt-save\">保存模板</button> <button class=\"btn\" type=\"button\" id=\"mt-apply\">写入所选照片（模拟）</button>";
  }
  if(id==="match"){
    const ref=S.assets.find(a=>a.id===(T.matchRef||"a1"))||S.assets[0];
    const tg=T.matchTargets||["pB","pC"];
    return "<h3>参考仿色</h3><p class=\"muted\">选一张参考 → 选择批量目标 → 生成匹配后仍可手调。演示为模拟结果。</p><div class=\"grid-2\"><div><h4>参考</h4><div class=\"ref-pick\">"+S.assets.map(a=>"<button type=\"button\" class=\"rp "+(a.id===ref.id?"on":"")+"\" data-mref=\""+a.id+"\"><img src=\""+GJ.thumbUrl(a.file)+"\"/><span>"+a.name+"</span></button>").join("")+"</div></div><div><h4>批量目标</h4>"+S.photos.filter(p=>p.shot).map(p=>"<label class=\"todo\"><input type=\"checkbox\" data-mt=\""+p.id+"\" "+(tg.includes(p.id)?"checked":"")+"/> <img src=\""+GJ.thumbUrl(p.file)+"\" style=\"width:36px;height:36px;object-fit:cover;border-radius:4px\"/> "+p.name+"</label>").join("")+"</div></div><div style=\"margin-top:10px\"><button class=\"btn primary\" type=\"button\" id=\"match-run\">生成匹配</button> <button class=\"btn\" type=\"button\" id=\"match-dr\">到暗室手调</button></div><div id=\"match-res\" style=\"margin-top:10px\">"+(T.matchDone?"<div class=\"kv\"><span>上次结果</span><b>已按「"+ref.name+"」为 "+tg.length+" 张生成匹配变体（模拟）</b></div>":"")+"</div>";
  }
  if(id==="frame"){
    return "<h3>即时胶片相框库 <span class=\"tag-plan\">规划预览</span></h3><p class=\"muted\">联名相框系列需要授权后开放。当前可在暗室使用内置普通胶片与相框。</p><div class=\"ref-pick\">"+["经典白边","暖灰卡纸","胶片齿孔"].map(n=>"<div class=\"rp\"><div style=\"height:70px;border:6px solid #e8e4dc;background:#555;border-radius:3px\"></div><span>"+n+" · 内置</span></div>").join("")+["联名 A","联名 B"].map(n=>"<div class=\"rp\" style=\"opacity:.55\"><div style=\"height:70px;border:6px dashed var(--line2);border-radius:3px\"></div><span>"+n+" · 需授权</span></div>").join("")+"</div>";
  }
  if(id==="disk"){
    return "<h3>磁盘清理</h3><table class=\"table\"><tbody><tr><td>代理预览缓存</td><td>1.8 GB</td><td><label><input type=\"checkbox\" id=\"dk-proxy\" checked/> 清理</label></td></tr><tr><td>缩略图缓存</td><td>420 MB</td><td><label><input type=\"checkbox\" id=\"dk-thumb\"/> 清理</label></td></tr><tr><td>导出临时文件</td><td>96 MB</td><td><label><input type=\"checkbox\" id=\"dk-exp\"/> 清理</label></td></tr></tbody></table><button class=\"btn primary\" type=\"button\" id=\"dk-run\" style=\"margin-top:10px\">扫描并清理（模拟）</button> <span class=\"muted\" id=\"dk-res\">"+(T.diskMsg||"")+"</span>";
  }
  return "<h3>开发者诊断</h3><p class=\"muted\">F9 显示界面标注层。演示中可开关。</p><label><input type=\"checkbox\" id=\"dg-on\" "+(T.diag?"checked":"")+"/> 显示标注层</label><table class=\"table\" style=\"margin-top:10px\"><tbody><tr><td>当前路由</td><td>"+S.route+"</td></tr><tr><td>当前照片</td><td>"+S.currentPhoto+"</td></tr><tr><td>照片数</td><td>"+S.photos.length+"</td></tr><tr><td>存储键</td><td>"+GJ.STORAGE_KEY+"</td></tr></tbody></table>";
}
function viewToolbox(){
  const cur=S._tool||"color";
  return "<div class=\"toolbar\"><strong>工具箱</strong></div><div class=\"layout-split cols-2L tool-split\"><div class=\"side\"><div class=\"muted\" style=\"padding:4px 8px\">工具</div>"
    +TOOLS.map(t=>"<div class=\"list-item tool-item "+(t.id===cur?"on":"")+"\" data-tool=\""+t.id+"\"><div><div>"+t.name+(t.plan?" <span class=\"tag-plan\">规划预览</span>":"")+"</div><div class=\"muted\" style=\"font-size:11px\">"+t.desc+"</div></div></div>").join("")
    +"</div><div class=\"center page-scroll\" id=\"tool-panel\">"+toolPanel(cur)+"</div></div>";
}
function bindToolbox(){
  const T=S.tools||(S.tools={});
  $$("[data-tool]").forEach(b=>b.onclick=()=>{ S._tool=b.dataset.tool; persist(); render(); });
  const on=(sel,fn)=>{ const e=$(sel); if(e) e.onclick=fn; };
  on("#lut-add",()=>{ const n=$("#lut-new").value.trim(); if(!n){toast("请输入名称");return;} T.luts=T.luts||[{n:"秋冬暖棕 · 胶片",k:"暖"},{n:"棚拍中性灰",k:"中性"},{n:"低饱和冷调",k:"冷"}]; T.luts.push({n:n,k:"自定义"}); persist(); render(); toast("已添加预设"); });
  on("#lut-import",()=>toast("已模拟导入 Autumn_Warm.cube"));
  $$("[data-lut]").forEach(b=>b.onclick=()=>{ const p=photo(S.currentPhoto); const id="v"+Date.now(); p.variants.push({id:id,name:"预设变体",edits:{exp:5,temp:12,tint:0,con:8,hi:0,sh:0,sat:-6},main:false}); persist(); toast("已为 "+p.name+" 新建预设变体"); });
  on("#rn-prev",()=>{ T.renameRule=$("#rn-rule").value; persist(); render(); });
  on("#rn-save",()=>{ T.renameRule=$("#rn-rule").value; persist(); toast("命名规则已保存"); });
  on("#mt-save",()=>{ T.meta={creator:$("#mt-creator").value,credit:$("#mt-credit").value,rights:$("#mt-rights").value}; persist(); toast("元数据模板已保存"); });
  on("#mt-apply",()=>toast("已模拟写入 "+S.photos.filter(p=>p.shot).length+" 张照片的 IPTC"));
  $$("[data-mref]").forEach(b=>b.onclick=()=>{ T.matchRef=b.dataset.mref; persist(); render(); });
  $$("[data-mt]").forEach(c=>c.onchange=()=>{ T.matchTargets=$$("[data-mt]").filter(x=>x.checked).map(x=>x.dataset.mt); persist(); });
  on("#match-run",()=>{ const tg=T.matchTargets||["pB","pC"]; if(!tg.length){toast("请选择目标照片");return;} tg.forEach(id=>{ const p=photo(id); p.variants.push({id:"vm"+Date.now()+id,name:"仿色匹配",edits:{exp:3,temp:10,tint:2,con:4,hi:-5,sh:5,sat:-4},main:false}); }); T.matchDone=true; persist(); render(); toast("已生成 "+tg.length+" 个仿色匹配变体（模拟）"); });
  on("#match-dr",()=>{ const tg=T.matchTargets||["pB"]; if(tg[0]) S.currentPhoto=tg[0]; persist(); go("darkroom"); });
  on("#dk-run",()=>{ const mb=($("#dk-proxy").checked?1800:0)+($("#dk-thumb").checked?420:0)+($("#dk-exp").checked?96:0); T.diskMsg="已模拟释放 "+(mb/1000).toFixed(2)+" GB"; persist(); render(); });
  const dg=$("#dg-on"); if(dg) dg.onchange=()=>{ T.diag=dg.checked; persist(); document.body.classList.toggle("diag",T.diag); toast(T.diag?"标注层已开启":"标注层已关闭"); };
  document.body.classList.toggle("diag",!!T.diag);
}

function viewTasks(){
  const jobs=S.filmJobs.concat(S.selection.receipt?[{id:"receipt",status:"done",photoId:"delivery"}]:[]);
  return "<div class=\"toolbar\"><strong>任务中心</strong></div><div class=\"page-scroll\">"+(jobs.length?jobs.map(j=>"<div class=\"card list-item\"><span>"+j.id+"</span><span class=\"chip "+(j.status==="done"?"on":"")+"\">"+j.status+"</span></div>").join(""):"<div class=\"muted\">暂无后台任务</div>")+"</div>";
}
function bindTasks(){}

function viewSettings(){
  return "<div class=\"toolbar\"><strong>设置</strong></div><div class=\"page-scroll\" style=\"max-width:640px\"><div class=\"card panel\"><h4>外观</h4><label><input type=\"checkbox\" checked/> 深色界面</label></div>"
    +"<div class=\"card panel\"><h4>性能</h4><label><input type=\"checkbox\" checked/> 使用代理预览</label></div>"
    +"<div class=\"card panel\"><h4>快捷键</h4><p class=\"muted\">B 原图对比 · Esc 关闭浮层 · Alt+曝光 = sRGB 裁切提示</p></div>"
    +"<div class=\"card panel\"><h4>重置</h4><button class=\"btn\" type=\"button\" id=\"set-reset\">重置演示数据</button></div></div>";
}
function bindSettings(){ $("#set-reset").onclick=()=>{ S=GJ.reset(); persist(); render(); toast("已重置"); }; }

function viewLicense(){
  return "<div class=\"toolbar\"><strong>授权与版本</strong></div><div class=\"page-scroll\"><div class=\"card panel\"><h4>光镜 Kitao Studio</h4><p>演示版 · 样例数据</p><p>版本 R5.5 UI 演示包</p><button class=\"btn\" type=\"button\" id=\"lic-act\">激活…</button></div>"
    +"<div class=\"card panel\"><h4>联名相框授权</h4><p class=\"muted\">需授权系列 <span class=\"tag-plan\">规划预览</span></p></div></div>";
}
function bindLicense(){ $("#lic-act").onclick=()=>modal("激活","<input class=\"input\" placeholder=\"许可证密钥\" style=\"width:100%\"/>",[{label:"取消"},{label:"激活",primary:true,fn:()=>toast("演示版无需真实激活")}]); }

function viewHelp(){
  return "<div class=\"toolbar\"><strong>帮助</strong></div><div class=\"page-scroll\"><div class=\"card panel\"><h4>演示说明</h4><p>左侧导航自由探索。工作台「开始演示」沿线：素材→策划→联机→归片→暗室→选片→回执。</p><p>灯箱观片从暗室「比较 ▾」或胶片条右键进入，替换中央观片区。</p></div>"
    +"<div class=\"card panel\"><h4>关于品牌</h4><p>产品名：光镜 / Kitao Studio。界面不出现旧品牌。</p></div></div>";
}
function bindHelp(){}

function closeMenus(){ $$(".menu-pop").forEach(m=>m.remove()); $$(".menus>button").forEach(b=>b.classList.remove("open")); }
function openMenu(btn){
  closeMenus();
  const key=btn.dataset.menu;
  const items={
    file:[{l:"重置演示",fn:()=>{ if(confirm("重置全部样例操作？")){ S=GJ.reset(); persist(); render(); toast("已重置演示"); }}},{l:"模拟导出当前页",fn:()=>toast("已模拟导出")}],
    project:[{l:"打开策划中心",fn:()=>go("planning")},{l:"项目历史",fn:()=>{ go("workbench"); setTimeout(()=>{ const b=$("#wb-hi"); if(b) b.click(); },0); }},{sep:1},{l:"秋冬服装型录（当前）",fn:()=>toast("当前项目")}],
    edit:[{l:"撤销（演示）",fn:()=>toast("无可撤销")},{l:"重做（演示）",fn:()=>toast("无可重做")},{sep:1},{l:"保存批注/文档",fn:()=>{ persist(); toast("已保存"); }}],
    view:[{l:"工作台",fn:()=>go("workbench")},{l:"暗室",fn:()=>go("darkroom")},{l:"策划中心",fn:()=>go("planning")},{sep:1},{l:"收起检查器（窄窗）",fn:()=>toast("窄窗自动收起检查器")}],
    tools:[{l:"工具箱",fn:()=>go("toolbox")},{l:"任务中心",fn:()=>go("tasks")},{l:"参考仿色",fn:()=>{ S._tool="match"; go("toolbox"); }}],
    help:[{l:"演示说明",fn:()=>go("help")},{l:"授权与版本",fn:()=>go("license")}]
  }[key]||[];
  const pop=document.createElement("div"); pop.className="menu-pop";
  items.forEach(it=>{
    if(it.sep){ const s=document.createElement("div"); s.className="sep"; pop.appendChild(s); return; }
    const b=document.createElement("button"); b.type="button"; b.textContent=it.l; b.onclick=()=>{ closeMenus(); it.fn(); }; pop.appendChild(b);
  });
  btn.classList.add("open"); btn.style.position="relative"; btn.appendChild(pop);
}

function render(){
  layoutFit(); renderNav();
  const surface=$("#surface");
  const map={
    workbench:[viewWorkbench,bindWorkbench], assets:[viewAssets,bindAssets], canvas:[viewCanvas,bindCanvas],
    calendar:[viewCalendar,bindCalendar], planning:[viewPlanning,bindPlanning], workflow:[viewWorkflow,bindWorkflow],
    shoot:[viewShoot,bindShoot], darkroom:[viewDarkroom,bindDarkroom],
    finance:[viewFinance,bindFinance], toolbox:[viewToolbox,bindToolbox], tasks:[viewTasks,bindTasks],
    settings:[viewSettings,bindSettings], license:[viewLicense,bindLicense], help:[viewHelp,bindHelp]
  };
  if(S.route==="lighttable"){ S.route="darkroom"; S._ltOpen=true; }
  const pair=map[S.route]||map.workbench;
  surface.innerHTML=pair[0]();
  try{ pair[1](); }catch(e){ console.error(e); toast("视图绑定异常："+e.message); }
  const label=(NAV.concat(NAV2).find(n=>n.id===S.route)||{}).label||"";
  $("#status-left").textContent=S.project.name+" · "+label+(S._ltOpen?" · 灯箱":"");
}

function boot(){
  $("#btn-reset").onclick=()=>{ if(confirm("重置全部样例操作？")){ S=GJ.reset(); persist(); render(); toast("已重置演示"); } };
  window.addEventListener("resize", ()=>{ layoutFit(); });
  document.querySelectorAll(".titlebar .menus button").forEach(b=>b.onclick=(e)=>{ e.stopPropagation(); if(b.classList.contains("open")) closeMenus(); else openMenu(b); });
  document.addEventListener("click",()=>closeMenus());
  if(!S.route) S.route="workbench";
  render();
}
boot();
})();
