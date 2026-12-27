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
function geometryOf(car){
 const e=car.engine||{},b=buildOf(car),disp=Math.max(100,Number(e.displacement)||1600);
 const type=String(e.type||"").toUpperCase();
 let cylinders=Number(e.cylinders)||Number(b.geometry&&b.geometry.cylinders)||0;
 if(!cylinders)cylinders=/V12|W12/.test(type)?12:/V10/.test(type)?10:/V8/.test(type)?8:/V6|VQ|直6|I6|INLINE.?6/.test(type)?6:/V5/.test(type)?5:/V4/.test(type)?4:disp<=1000?3:4;
 cylinders=clamp(Math.round(cylinders),1,16);
 const baseBore=Number(b.geometryBase&&b.geometryBase.boreMm)||Number(e.bore)||86;
 const baseStroke=Number(b.geometryBase&&b.geometryBase.strokeMm)||Number(e.stroke)||disp*1000/(Math.PI/4*baseBore*baseBore*cylinders);
 const current=b.geometry||{};
 return {cylinders,baseBore,baseStroke,boreMm:clamp(Number(current.boreMm)||baseBore,baseBore*.90,baseBore*1.10),strokeMm:clamp(Number(current.strokeMm)||baseStroke,baseStroke*.90,baseStroke*1.10)};
}
function displacementOf(g){return Math.PI/4*g.boreMm*g.boreMm*g.strokeMm*g.cylinders/1000}
const CROWN_OPTIONS=[
 {id:"flat",name:"フラット / FLAT",offset:0,desc:"標準的なピストンクラウン"},
 {id:"dome",name:"ドーム / DOME",offset:-2,desc:"燃焼室容積を減らして圧縮比を高める"},
 {id:"dish",name:"ディッシュ / DISH",offset:3,desc:"燃焼室容積を増やして圧縮比を下げる"}
];
function combustionOf(car,sweptCc,cylinders){
 const e=car.engine||{},b=buildOf(car),old=b.combustion||{};
 const baseCR=clamp(Number(old.baseCompressionRatio)||Number(e.compressionRatio)||Number(e.compression)||10,6,16);
 const baseSwept=Math.max(1,Number(b.baseDisplacement)||Number(e.displacement)||sweptCc)/Math.max(1,cylinders);
 const baseChamber=Math.max(5,baseSwept/(baseCR-1));
 const chamber=clamp(Number(old.chamberVolumeCc)||baseChamber,baseChamber*.70,baseChamber*1.35);
 const crown=CROWN_OPTIONS.some(x=>x.id===old.pistonCrown)?old.pistonCrown:"flat";
 const offset=CROWN_OPTIONS.find(x=>x.id===crown).offset,effective=Math.max(5,chamber+offset);
 const ratio=(sweptCc/Math.max(1,cylinders)+effective)/effective;
 return {baseCompressionRatio:baseCR,baseChamberVolumeCc:baseChamber,chamberVolumeCc:chamber,pistonCrown:crown,headWork:clamp(Math.round(Number(old.headWork)||0),0,3),compressionRatio:clamp(ratio,4,20)};
}
function selectedItems(car){const b=buildOf(car);return CATALOG.map(g=>g.items.find(p=>p.id===b[g.slot])||g.items[0])}
function apply(car){
 const c=JSON.parse(JSON.stringify(car));const items=selectedItems(c);
 let power=1,torque=1,weight=0,durability=0;
 for(const p of items){power*=p.power;torque*=p.torque;weight+=p.weight;durability+=p.durability}
 c.engine=c.engine||{};c.engineBuild=buildOf(c);
 const g=geometryOf(c),stockDisplacement=Math.max(100,Number(c.engine.displacement)||1600);
 const baseDisplacement=Math.max(100,Number(c.engineBuild.baseDisplacement)||stockDisplacement);
 const capacity=displacementOf(g),capacityRatio=capacity/baseDisplacement;
 c.engineBuild.geometryBase=c.engineBuild.geometryBase||{boreMm:g.baseBore,strokeMm:g.baseStroke,cylinders:g.cylinders};
 c.engineBuild.geometry={boreMm:+g.boreMm.toFixed(2),strokeMm:+g.strokeMm.toFixed(2),cylinders:g.cylinders};
 c.engineBuild.baseDisplacement=baseDisplacement;
 c.engine.displacement=+capacity.toFixed(1);
 const basePower=Math.max(1,Number(c.engineBuild.basePower)||Number(c.engine.power)||1);
 const baseTorque=Math.max(1,Number(c.engineBuild.baseTorque)||Number(c.engine.torque)||1);
 c.engineBuild.basePower=basePower;c.engineBuild.baseTorque=baseTorque;
 const combustion=combustionOf(c,capacity,g.cylinders);c.engineBuild.combustion=combustion;
 const compressionDelta=combustion.compressionRatio-combustion.baseCompressionRatio;
 const compressionPower=clamp(1+compressionDelta*.012,.90,1.08),compressionTorque=clamp(1+compressionDelta*.006,.94,1.04);
 const headStage=clamp(Number(combustion.headWork)||0,0,3),headPower=1+headStage*.012,headTorque=1+headStage*.006;
 const combustionPower=compressionPower*headPower,combustionTorque=compressionTorque*headTorque;
 const compressionPenalty=Math.max(0,combustion.compressionRatio-12)*2.5;
 c.engine.compressionRatio=+combustion.compressionRatio.toFixed(2);
 c.engine.power=Math.max(1,basePower*Math.pow(capacityRatio,.78)*power*combustionPower);
 c.engine.torque=Math.max(1,baseTorque*capacityRatio*torque*combustionTorque);
 c.weight=Math.max(200,Number(c.weight||1300)+weight);
 c.engineBuildStats={durability:clamp(Math.round(durability/items.length-compressionPenalty-headStage*1.5),1,100),powerFactor:power*combustionPower,torqueFactor:torque*combustionTorque,weight,capacityRatio,displacement:capacity,compressionRatio:combustion.compressionRatio,combustionPower,headWork:headStage};
 if(c.engineBuild.turbo!=="turbo_oem"){c.engine.forcedInduction=true;c.engine.type=String(c.engine.type||"")+" + Turbo";}
 return c;
}
function render(){
 const car=root.selected&&root.selected(),host=document.getElementById("engineBuildParts");
 if(!host)return;
 if(!car){host.innerHTML='<div class="notice">先にガレージへ車両を登録してください。</div>';return}
 car.engineBuild=buildOf(car);
 host.innerHTML=CATALOG.map(g=>{const active=g.items.find(p=>p.id===car.engineBuild[g.slot])||g.items[0];return '<div class="card span4"><div class="row between"><h3>'+g.category+'</h3><span class="pill">'+(active.price===0?"STANDARD":"UPGRADED")+'</span></div><div class="tiny muted">現在：'+active.name+'</div><label for="build_'+g.slot+'">交換パーツ</label><select id="build_'+g.slot+'" onchange="setEngineBuild(\''+g.slot+'\',this.value)">'+g.items.map(p=>'<option value="'+p.id+'" '+(p.id===active.id?"selected":"")+'>'+p.name+(p.price?" · ¥"+p.price.toLocaleString("ja-JP"):" · 標準")+'</option>').join("")+'</select><p class="tiny muted">'+active.brand+' · '+active.desc+'</p><div class="tiny">出力 '+(active.power>=1?"+":"") +((active.power-1)*100).toFixed(1)+'% / トルク '+((active.torque-1)*100>=0?"+":"")+((active.torque-1)*100).toFixed(1)+'% / 耐久 '+active.durability+'/100</div></div>'}).join("");
 const applied=apply(car);const summary=document.getElementById("engineBuildSummary");
 if(summary)summary.textContent="搭載パーツ "+CATALOG.length+" 系統\\n排気量 "+Math.round(applied.engine.displacement).toLocaleString("ja-JP")+" cc\\n圧縮比 "+applied.engineBuildStats.compressionRatio.toFixed(2)+":1\\n推定エンジン耐久指数 "+applied.engineBuildStats.durability+"/100\\n出力補正 ×"+applied.engineBuildStats.powerFactor.toFixed(3)+"\\nトルク補正 ×"+applied.engineBuildStats.torqueFactor.toFixed(3);
 const geometry=geometryOf(car),geomHost=document.getElementById("engineGeometry");
 if(geomHost)geomHost.innerHTML='<div class="card span12"><h2>DISPLACEMENT / GEOMETRY TUNER</h2><p class="tiny muted">ボア径・ストロークを変更すると排気量を幾何学式から再計算。元の車両スペックは保持し、変更値だけを車両ごとに保存します。</p><div class="metrics"><div class="metric"><b>'+geometry.cylinders+'</b><small>CYLINDERS · 推定/登録値</small></div><div class="metric"><b>'+geometry.baseBore.toFixed(2)+' × '+geometry.baseStroke.toFixed(2)+' mm</b><small>BASE BORE × STROKE</small></div><div class="metric"><b id="geometryDisplacement">'+Math.round(applied.engine.displacement).toLocaleString("ja-JP")+' cc</b><small>CURRENT DISPLACEMENT</small></div></div><div class="grid"><div class="card span6"><div class="row between"><label for="engineBore">ボア径 / BORE</label><output id="engineBoreValue">'+geometry.boreMm.toFixed(2)+' mm</output></div><input id="engineBore" type="range" min="'+(geometry.baseBore*.90).toFixed(2)+'" max="'+(geometry.baseBore*1.10).toFixed(2)+'" step="0.05" value="'+geometry.boreMm.toFixed(2)+'" oninput="previewEngineGeometry(\'boreMm\',this.value)"></div><div class="card span6"><div class="row between"><label for="engineStroke">ストローク / STROKE</label><output id="engineStrokeValue">'+geometry.strokeMm.toFixed(2)+' mm</output></div><input id="engineStroke" type="range" min="'+(geometry.baseStroke*.90).toFixed(2)+'" max="'+(geometry.baseStroke*1.10).toFixed(2)+'" step="0.05" value="'+geometry.strokeMm.toFixed(2)+'" oninput="previewEngineGeometry(\'strokeMm\',this.value)"></div></div><div class="actions"><button onclick="resetEngineGeometry()">純正ボア・ストロークに戻す</button></div><p class="tiny muted">※気筒数は登録エンジン情報から取得し、未登録時はエンジン形式/排気量から推定します。ボア・ストロークの変更可能範囲はゲーム内バランス用の±10%。実車の加工限界や適合を示すものではありません。</p></div>';
 const combustion=combustionOf(car,applied.engine.displacement,geometry.cylinders),combHost=document.getElementById("engineCombustion");
 if(combHost)combHost.innerHTML='<div class="card span12"><h2>COMBUSTION / HEAD WORK LAB</h2><p class="tiny muted">圧縮比と燃焼室クリアランス容積は連動。ピストンクラウン形状とヘッド加工も出力・トルク・耐久指数にゲーム内補正として反映します。</p><div class="metrics"><div class="metric"><b id="engineCompressionValue">'+combustion.compressionRatio.toFixed(2)+':1</b><small>COMPRESSION RATIO</small></div><div class="metric"><b id="engineChamberValue">'+combustion.chamberVolumeCc.toFixed(2)+' cc</b><small>CLEARANCE VOLUME / CYL</small></div><div class="metric"><b>'+combustion.baseCompressionRatio.toFixed(2)+':1</b><small>STOCK COMPRESSION</small></div></div><div class="grid"><div class="card span6"><div class="row between"><label for="engineCompression">圧縮比 / COMPRESSION</label><output id="engineCompressionOutput">'+combustion.compressionRatio.toFixed(2)+':1</output></div><input id="engineCompression" type="range" min="7" max="16" step="0.1" value="'+clamp(combustion.compressionRatio,7,16).toFixed(1)+'" oninput="setEngineCombustion(\'compressionRatio\',this.value)"></div><div class="card span6"><div class="row between"><label for="engineChamber">燃焼室容積 / CHAMBER VOLUME</label><output id="engineChamberOutput">'+combustion.chamberVolumeCc.toFixed(2)+' cc</output></div><input id="engineChamber" type="range" min="'+(combustion.baseChamberVolumeCc*.70).toFixed(2)+'" max="'+(combustion.baseChamberVolumeCc*1.35).toFixed(2)+'" step="0.1" value="'+combustion.chamberVolumeCc.toFixed(2)+'" oninput="setEngineCombustion(\'chamberVolumeCc\',this.value)"></div><div class="card span6"><label for="engineCrown">ピストンクラウン形状 / PISTON CROWN</label><select id="engineCrown" onchange="setEngineCombustion(\'pistonCrown\',this.value)">'+CROWN_OPTIONS.map(x=>'<option value="'+x.id+'" '+(x.id===combustion.pistonCrown?'selected':'')+'>'+x.name+'</option>').join("")+'</select><p class="tiny muted">'+CROWN_OPTIONS.find(x=>x.id===combustion.pistonCrown).desc+'</p></div><div class="card span6"><label for="engineHeadWork">ヘッド加工 / HEAD WORK</label><select id="engineHeadWork" onchange="setEngineCombustion(\'headWork\',this.value)"><option value="0" '+(combustion.headWork===0?'selected':'')+'>純正 / STOCK</option><option value="1" '+(combustion.headWork===1?'selected':'')+'>ライトポート加工</option><option value="2" '+(combustion.headWork===2?'selected':'')+'>フルポート加工</option><option value="3" '+(combustion.headWork===3?'selected':'')+'>競技用ヘッドワーク</option></select><p class="tiny muted">ゲーム内補正：出力 +'+(combustion.headWork*1.2).toFixed(1)+'% / トルク +'+(combustion.headWork*.6).toFixed(1)+'%</p></div></div><div class="actions"><button onclick="resetEngineCombustion()">燃焼・ヘッド設定を純正に戻す</button></div><p class="tiny muted">※燃焼室容積は気筒あたりのクリアランス容積換算値です。実車の燃焼室測定値、ノッキング限界、加工適合を保証するものではありません。高圧縮設定ではゲーム内耐久指数にペナルティが入ります。</p></div>';

}
function saveGeometry(car,g){car.engineBuild=buildOf(car);car.engineBuild.geometryBase=car.engineBuild.geometryBase||{boreMm:g.baseBore,strokeMm:g.baseStroke,cylinders:g.cylinders};car.engineBuild.baseDisplacement=Number(car.engineBuild.baseDisplacement)||Number(car.engine.displacement)||1600;car.engineBuild.basePower=Number(car.engineBuild.basePower)||Number(car.engine.power)||1;car.engineBuild.baseTorque=Number(car.engineBuild.baseTorque)||Number(car.engine.torque)||1;car.engineBuild.geometry={boreMm:+g.boreMm.toFixed(2),strokeMm:+g.strokeMm.toFixed(2),cylinders:g.cylinders}}
function previewGeometry(key,value){const car=root.selected&&root.selected();if(!car)return;const g=geometryOf(car);g[key]=Number(value);g[key]=clamp(g[key],g["base"+(key==="boreMm"?"Bore":"Stroke")]*.90,g["base"+(key==="boreMm"?"Bore":"Stroke")]*1.10);saveGeometry(car,g);if(root.persist)root.persist();const bore=document.getElementById("engineBore"),stroke=document.getElementById("engineStroke");if(bore&&key==="boreMm")document.getElementById("engineBoreValue").textContent=g.boreMm.toFixed(2)+" mm";if(stroke&&key==="strokeMm")document.getElementById("engineStrokeValue").textContent=g.strokeMm.toFixed(2)+" mm";const out=apply(car);const displacementLabel=document.getElementById("geometryDisplacement");if(displacementLabel)displacementLabel.textContent=Math.round(out.engine.displacement).toLocaleString("ja-JP")+" cc";const el=document.getElementById("engineBuildSummary");if(el)el.textContent="搭載パーツ "+CATALOG.length+" 系統\n排気量 "+Math.round(out.engine.displacement).toLocaleString("ja-JP")+" cc\n推定エンジン耐久指数 "+out.engineBuildStats.durability+"/100\n出力補正 ×"+out.engineBuildStats.powerFactor.toFixed(3)+"\nトルク補正 ×"+out.engineBuildStats.torqueFactor.toFixed(3);if(root.render)root.render();if(root.renderTuning)root.renderTuning();if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno()}
function saveCombustion(car,next){car.engineBuild=buildOf(car);const g=geometryOf(car),prev=combustionOf(car,displacementOf(g),g.cylinders);car.engineBuild.combustion={...prev,...next};}
function setCombustion(key,value){
 const car=root.selected&&root.selected();if(!car)return;
 const g=geometryOf(car),disp=displacementOf(g),old=combustionOf(car,disp,g.cylinders);let next={...old};
 if(key==="compressionRatio"){const ratio=clamp(Number(value),7,16),crown=CROWN_OPTIONS.find(x=>x.id===next.pistonCrown)||CROWN_OPTIONS[0];next.chamberVolumeCc=Math.max(5,(disp/g.cylinders)/(ratio-1)-crown.offset);}
 else if(key==="chamberVolumeCc")next.chamberVolumeCc=clamp(Number(value),old.baseChamberVolumeCc*.70,old.baseChamberVolumeCc*1.35);
 else if(key==="pistonCrown"&&CROWN_OPTIONS.some(x=>x.id===value))next.pistonCrown=value;
 else if(key==="headWork")next.headWork=clamp(Math.round(Number(value)),0,3);
 saveCombustion(car,next);if(root.persist)root.persist();render();
 if(root.render)root.render();if(root.renderTuning)root.renderTuning();
 if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno();
}
function resetCombustion(){
 const car=root.selected&&root.selected();if(!car)return;
 const g=geometryOf(car),base=combustionOf(car,displacementOf(g),g.cylinders);
 car.engineBuild=buildOf(car);car.engineBuild.combustion={baseCompressionRatio:base.baseCompressionRatio,baseChamberVolumeCc:base.baseChamberVolumeCc,chamberVolumeCc:base.baseChamberVolumeCc,pistonCrown:"flat",headWork:0};
 if(root.persist)root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning();
}
function resetGeometry(){const car=root.selected&&root.selected();if(!car)return;const g=geometryOf(car);g.boreMm=g.baseBore;g.strokeMm=g.baseStroke;saveGeometry(car,g);root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning()}
function set(slot,id){const car=root.selected&&root.selected();const group=CATALOG.find(g=>g.slot===slot);if(!car||!group||!group.items.some(p=>p.id===id))return;car.engineBuild=buildOf(car);car.engineBuild[slot]=id;root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning();if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno()}
function reset(){const car=root.selected&&root.selected();if(!car)return;const previous=car.engineBuild||{};car.engineBuild={...defaults,geometryBase:previous.geometryBase,geometry:previous.geometry,baseDisplacement:previous.baseDisplacement,basePower:previous.basePower,baseTorque:previous.baseTorque,combustion:previous.combustion};root.persist();render();if(root.render)root.render();if(root.renderTuning)root.renderTuning()}
root.EngineBuildLab={catalog:()=>CATALOG.map(g=>({...g,items:g.items.map(p=>({...p}))})),apply,render,set,reset,defaults:{...defaults}};
root.setEngineBuild=set;root.resetEngineBuild=reset;root.renderEngineBuild=render;root.previewEngineGeometry=previewGeometry;root.resetEngineGeometry=resetGeometry;root.setEngineCombustion=setCombustion;root.resetEngineCombustion=resetCombustion;
})(window);
