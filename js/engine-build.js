/* ENGINE BUILD LAB — per-car internal engine components */
(function(root){
"use strict";
const CATALOG=[
{slot:"pistons",category:"ピストン",items:[
{id:"piston_oem",name:"純正ピストン",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準仕様。バランス重視。"},
{id:"piston_forged",name:"鍛造ピストン",brand:"Forged Core",price:280000,power:1.035,torque:1.025,weight:1,durability:94,desc:"高負荷に対応する強化仕様。"},
{id:"piston_light",name:"軽量鍛造ピストン",brand:"Forged Core",price:390000,power:1.045,torque:1.02,weight:-2,durability:90,desc:"往復重量を抑え高回転レスポンスを狙う。"}]},
{slot:"rods",category:"コンロッド",items:[
{id:"rod_oem",name:"純正コンロッド",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:68,desc:"標準仕様。"},
{id:"rod_forged",name:"H断面鍛造コンロッド",brand:"Forged Core",price:220000,power:1.015,torque:1.025,weight:1,durability:95,desc:"高出力向けの強化ロッド。"},
{id:"rod_titanium",name:"高強度軽量コンロッド",brand:"Titan Works",price:460000,power:1.025,torque:1.02,weight:-2,durability:96,desc:"軽量化と強度を両立する競技仕様。"}]},
{slot:"crank",category:"クランクシャフト",items:[
{id:"crank_oem",name:"純正クランクシャフト",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:72,desc:"標準ストローク。"},
{id:"crank_forged",name:"鍛造クランクシャフト",brand:"Forged Core",price:340000,power:1.02,torque:1.035,weight:3,durability:97,desc:"高トルク負荷を想定した強化仕様。"},
{id:"crank_light",name:"軽量クランクシャフト",brand:"Rotating Lab",price:420000,power:1.035,torque:1.015,weight:-3,durability:88,desc:"回転慣性を抑えたレスポンス重視。"}]},
{slot:"bearings",category:"メタル / ベアリング",items:[
{id:"bearing_oem",name:"純正メタル",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準クリアランス想定。"},
{id:"bearing_race",name:"高負荷対応メタル",brand:"Precision Bearing",price:68000,power:1.008,torque:1.012,weight:0,durability:92,desc:"高負荷時の安定性をゲーム内耐久値に反映。"}]},
{slot:"gasket",category:"ヘッドガスケット",items:[
{id:"gasket_oem",name:"純正ヘッドガスケット",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準仕様。"},
{id:"gasket_mls",name:"メタル多層ガスケット",brand:"SealTech",price:88000,power:1.012,torque:1.012,weight:1,durability:94,desc:"高負荷を想定した強化仕様。"}]},
{slot:"valves",category:"バルブ",items:[
{id:"valve_oem",name:"純正バルブ",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:72,desc:"標準仕様。"},
{id:"valve_light",name:"軽量バルブセット",brand:"Valve Motion",price:148000,power:1.025,torque:1.012,weight:-1,durability:88,desc:"高回転域の吸排気効率を改善。"},
{id:"valve_race",name:"高耐熱バルブセット",brand:"Valve Motion",price:198000,power:1.02,torque:1.018,weight:1,durability:96,desc:"高温・高負荷向け。"}]},
{slot:"springs",category:"バルブスプリング",items:[
{id:"spring_oem",name:"純正バルブスプリング",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準仕様。"},
{id:"spring_dual",name:"強化ダブルスプリング",brand:"Valve Motion",price:128000,power:1.018,torque:1.008,weight:1,durability:93,desc:"高回転域のバルブ制御を強化。"}]},
{slot:"cam",category:"カムシャフト",items:[
{id:"cam_oem",name:"純正カムシャフト",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:72,desc:"低中速の扱いやすさ重視。"},
{id:"cam_street",name:"ストリートハイカム",brand:"Valve Motion",price:178000,power:1.045,torque:1.018,weight:1,durability:88,desc:"中高回転域を強化。"},
{id:"cam_race",name:"競技用ハイリフトカム",brand:"Valve Motion",price:268000,power:1.065,torque:0.995,weight:2,durability:82,desc:"高回転域に特化したピークパワー型。"}]},
{slot:"head",category:"シリンダーヘッド",items:[
{id:"head_oem",name:"純正シリンダーヘッド",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:72,desc:"標準ポート形状。"},
{id:"head_port",name:"ポート加工ヘッド",brand:"FlowTech",price:320000,power:1.045,torque:1.025,weight:2,durability:86,desc:"吸排気流量を高めた加工仕様。"}]},
{slot:"oil",category:"オイルポンプ",items:[
{id:"oil_oem",name:"純正オイルポンプ",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準仕様。"},
{id:"oil_high",name:"大容量オイルポンプ",brand:"CoolCore",price:118000,power:1.006,torque:1.008,weight:1,durability:95,desc:"高負荷時の潤滑余裕度を耐久値に反映。"}]},
{slot:"turbo",category:"ターボチャージャー",items:[
{id:"turbo_oem",name:"純正ターボ / NA標準",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"車両の標準過給構成を維持。"},
{id:"turbo_small",name:"レスポンス型タービン",brand:"Boost Works",price:380000,power:1.075,torque:1.09,weight:5,durability:86,desc:"低中速レスポンス寄り。NA車への装着はゲーム内換装扱い。"},
{id:"turbo_large",name:"大容量タービン",brand:"Boost Works",price:520000,power:1.13,torque:1.055,weight:8,durability:80,desc:"高回転・高出力寄り。"}]},
{slot:"intercooler",category:"インタークーラー",items:[
{id:"ic_oem",name:"純正冷却器 / 標準",brand:"OEM",price:0,power:1,torque:1,weight:0,durability:70,desc:"標準仕様。"},
{id:"ic_large",name:"大容量インタークーラー",brand:"CoolCore",price:148000,power:1.025,torque:1.03,weight:4,durability:92,desc:"過給時の出力安定性をゲーム内補正。"}]}
];
const defaults=Object.fromEntries(CATALOG.map(g=>[g.slot,g.items[0].id]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function buildOf(car){return {...defaults,...(car.engineBuild||{})}}
function selectedItems(car){const b=buildOf(car);return CATALOG.map(g=>g.items.find(p=>p.id===b[g.slot])||g.items[0])}
function apply(car){
 const c=JSON.parse(JSON.stringify(car));const items=selectedItems(c);
 let power=1,torque=1,weight=0,durability=0;
 for(const p of items){power*=p.power;torque*=p.torque;weight+=p.weight;durability+=p.durability}
 c.engine=c.engine||{};c.engine.power=Math.max(1,Number(c.engine.power||1)*power);
 c.engine.torque=Math.max(1,Number(c.engine.torque||1)*torque);
 c.weight=Math.max(200,Number(c.weight||1300)+weight);
 c.engineBuild=buildOf(c);
 c.engineBuildStats={durability:Math.round(durability/items.length),powerFactor:power,torqueFactor:torque,weight};
 if(items.some(p=>p.slot==="turbo"&&p.id!=="turbo_oem")){c.engine.forcedInduction=true;c.engine.type=String(c.engine.type||"")+" + Turbo";}
 return c;
}
function render(){
 const car=root.selected&&root.selected(),host=document.getElementById("engineBuildParts");
 if(!host)return;
 if(!car){host.innerHTML='<div class="notice">先にガレージへ車両を登録してください。</div>';return}
 car.engineBuild=buildOf(car);
 host.innerHTML=CATALOG.map(g=>{const active=g.items.find(p=>p.id===car.engineBuild[g.slot])||g.items[0];return '<div class="card span4"><div class="row between"><h3>'+g.category+'</h3><span class="pill">'+(active.price===0?"STANDARD":"UPGRADED")+'</span></div><div class="tiny muted">現在：'+active.name+'</div><label for="build_'+g.slot+'">交換パーツ</label><select id="build_'+g.slot+'" onchange="setEngineBuild(\''+g.slot+'\',this.value)">'+g.items.map(p=>'<option value="'+p.id+'" '+(p.id===active.id?"selected":"")+'>'+p.name+(p.price?" · ¥"+p.price.toLocaleString("ja-JP"):" · 標準")+'</option>').join("")+'</select><p class="tiny muted">'+active.brand+' · '+active.desc+'</p><div class="tiny">出力 '+(active.power>=1?"+":"") +((active.power-1)*100).toFixed(1)+'% / トルク '+((active.torque-1)*100>=0?"+":"")+((active.torque-1)*100).toFixed(1)+'% / 耐久 '+active.durability+'/100</div></div>'}).join("");
 const applied=apply(car);const summary=document.getElementById("engineBuildSummary");
 if(summary)summary.textContent="搭載パーツ "+CATALOG.length+" 系統\n推定エンジン耐久指数 "+applied.engineBuildStats.durability+"/100\n出力補正 ×"+applied.engineBuildStats.powerFactor.toFixed(3)+"\nトルク補正 ×"+applied.engineBuildStats.torqueFactor.toFixed(3);
}
function set(slot,id){const car=root.selected&&root.selected();const group=CATALOG.find(g=>g.slot===slot);if(!car||!group||!group.items.some(p=>p.id===id))return;car.engineBuild=buildOf(car);car.engineBuild[slot]=id;root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning();if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno()}
function reset(){const car=root.selected&&root.selected();if(!car)return;car.engineBuild={...defaults};root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning()}
root.EngineBuildLab={catalog:()=>CATALOG.map(g=>({...g,items:g.items.map(p=>({...p}))})),apply,render,set,reset,defaults:{...defaults}};
root.setEngineBuild=set;root.resetEngineBuild=reset;root.renderEngineBuild=render;
})(window);
