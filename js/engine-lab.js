/* ENGINE CONTROL LAB — per-car persistent calibration */
(function(root){
"use strict";
const defaults={ignition:0,afr:14.7,boostPsi:0,cam:0,revLimit:6500};
const specs=[
 {key:"ignition",label:"点火時期",min:-5,max:15,step:.5,unit:"°",help:"基準点からの進角・遅角。過度な進角はゲームモデル上も出力低下。"},
 {key:"afr",label:"空燃比（AFR）",min:10,max:16,step:.1,unit:"",help:"燃料と空気の比率。自然吸気・過給で最適域を変化させる簡易モデル。"},
 {key:"boostPsi",label:"ブースト圧",min:0,max:30,step:.5,unit:" psi",help:"ターボ／スーパーチャージャー車で出力に反映。NA車は数値を設定しても過給効果なし。"},
 {key:"cam",label:"カム特性",min:0,max:10,step:1,unit:" stage",help:"高回転寄りの特性へ変更。最大トルク発生回転数と高回転域の落ち込みに影響。"},
 {key:"revLimit",label:"レブリミット",min:4000,max:10000,step:100,unit:" rpm",help:"エンジン回転上限。車両・エンジンの実際の安全限界を保証する値ではありません。"}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number(v)||0));
function tuneOf(car){return {...defaults,...(car.engineTune||{})}}
function render(){
 const car=root.selected&&root.selected(),host=document.getElementById("engineControls"),summary=document.getElementById("engineTuneSummary");
 if(!host)return;
 if(!car){host.innerHTML='<div class="notice">先にガレージで車両を登録・選択してください。</div>';if(summary)summary.textContent="車両未選択";return}
 const tune=tuneOf(car);if(summary)summary.textContent=car.manufacturer+" "+car.name+" · "+car.engine.type+"\n設定は車両ごとに自動保存されます。";
 host.innerHTML=specs.map(s=>'<div class="card span6"><div class="sliderline"><label for="eng_'+s.key+'">'+s.label+'</label><output id="engv_'+s.key+'">'+tune[s.key]+s.unit+'</output></div><input id="eng_'+s.key+'" type="range" min="'+s.min+'" max="'+s.max+'" step="'+s.step+'" value="'+tune[s.key]+'" oninput="updateEngineTune(\''+s.key+'\',this.value,true)" onchange="updateEngineTune(\''+s.key+'\',this.value,false)"><p class="tiny">'+s.help+'</p></div>').join("");
}
function update(key,value,live){
 const car=root.selected&&root.selected();if(!car)return;
 const spec=specs.find(s=>s.key===key);if(!spec)return;
 car.engineTune=tuneOf(car);car.engineTune[key]=clamp(value,spec.min,spec.max);
 const out=document.getElementById("engv_"+key);if(out)out.textContent=car.engineTune[key]+spec.unit;
 if(!live){root.persist();if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno();if(root.render)root.render();}
}
function reset(){const car=root.selected&&root.selected();if(!car)return;car.engineTune={...defaults};root.persist();render();if(root.renderTuning)root.renderTuning();if(root.renderDyno&&document.getElementById("dyno")?.classList.contains("active"))root.renderDyno();}
root.renderEngineLab=render;root.updateEngineTune=update;root.resetEngineTune=reset;
})(window);
