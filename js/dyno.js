/* MOTORSPORT SANDBOX — DYNO LAB 2.0 */
(function(root){
"use strict";
const $=id=>document.getElementById(id);
function curveFor(car){
 const e=car.engine||{}, maxT=Math.max(1,Number(e.torque)||180); let peakT=Math.max(800,Number(e.peakTorqueRpm)||4200);
 const redline=Math.max(2500,Number((car.engineTune&&car.engineTune.revLimit)||(car.transmission&&car.transmission.redline)||car.redline)||6500);
 const setup=car.setup||{}, tune=car.engineTune||{};
 const installed=Array.isArray(car.aftermarket)?car.aftermarket:[];
 const forced=/turbo|supercharg|過給/i.test(String(e.type||""))||e.forcedInduction===true||installed.some(id=>/turbo|supercharger/.test(String(id)));
 const targetAfr=forced&&(Number(tune.boostPsi)||0)>0?11.8:12.8;
 const afrFactor=Math.max(.88,1-Math.abs((Number(tune.afr)||14.7)-targetAfr)*.012);
 const boostFactor=forced?1+(Number(tune.boostPsi)||0)*.018:1;
 const ignitionFactor=1+(Number(tune.ignition)||0)*.003;
 const cam=Number(tune.cam)||0;
 const baseTune=1+((Number(setup.ecu)||0)+(Number(setup.boost)||0)+(Number(setup.intake)||0)*.5+(Number(setup.exhaust)||0)*.35)/100;
 const tuneFactor=baseTune*afrFactor*boostFactor*ignitionFactor;
 peakT+=cam*180;
 const points=[];
 for(let rpm=800;rpm<=redline;rpm+=Math.max(100,Math.round(redline/55))){
  const shape=rpm<=peakT?.68+.32*rpm/peakT:1-(.22-cam*.012)*Math.pow((rpm-peakT)/(redline-peakT||1),1.15);
  const torque=maxT*shape*tuneFactor;points.push({rpm,torque,power:torque*rpm/7023.5});
 }
 return {points,redline,peakTorque:points.reduce((a,b)=>b.torque>a.torque?b:a,points[0]),peakPower:points.reduce((a,b)=>b.power>a.power?b:a,points[0])};
}
function draw(){
 const canvas=$("dynoChart"),c=root.selected&&root.selected();if(!canvas)return;
 const ctx=canvas.getContext("2d"),w=canvas.clientWidth||800,h=canvas.clientHeight||340,dpr=window.devicePixelRatio||1;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.fillStyle="#0b111b";ctx.fillRect(0,0,w,h);
 if(!c){ctx.fillStyle="#91a0b5";ctx.font="14px sans-serif";ctx.fillText("ガレージから車両を登録・選択してください",20,35);return}
 const d=curveFor(root.effectiveVehicle(c)),p=d.points,pad={l:48,r:48,t:24,b:38},pw=w-pad.l-pad.r,ph=h-pad.t-pad.b;
 const maxT=Math.ceil(Math.max(...p.map(x=>x.torque))*1.15/50)*50,maxP=Math.ceil(Math.max(...p.map(x=>x.power))*1.15/50)*50;
 const x=v=>pad.l+v/d.redline*pw,yT=v=>pad.t+ph-v/maxT*ph,yP=v=>pad.t+ph-v/maxP*ph;
 ctx.strokeStyle="#263448";ctx.lineWidth=1;ctx.fillStyle="#91a0b5";ctx.font="10px sans-serif";
 for(let i=0;i<=5;i++){const yy=pad.t+ph*i/5;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();ctx.fillText(String(Math.round(maxT*(5-i)/5)),5,yy+3);ctx.fillText(String(Math.round(maxP*(5-i)/5)),w-pad.r+5,yy+3)}
 for(let i=0;i<=5;i++){const xx=pad.l+pw*i/5;ctx.fillText(Math.round(d.redline*i/5).toLocaleString(),xx-12,h-13)}
 function line(key,scale,color){ctx.beginPath();p.forEach((v,i)=>{const xx=x(v.rpm),yy=scale(v[key]);if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy)});ctx.strokeStyle=color;ctx.lineWidth=2.6;ctx.stroke()}
 line("torque",yT,"#58d5e8");line("power",yP,"#ff805b");ctx.fillStyle="#58d5e8";ctx.fillText("TORQUE Nm",pad.l,14);ctx.fillStyle="#ff805b";ctx.fillText("POWER PS",w-105,14);ctx.fillStyle="#edf2fa";ctx.fillText("RPM",w/2-12,h-2);
}
function render(){
 const c=root.selected&&root.selected(),empty=$("dynoEmpty"),body=$("dynoBody");
 if(!c){if(empty)empty.hidden=false;if(body)body.hidden=true;draw();return}
 if(empty)empty.hidden=true;if(body)body.hidden=false;
 const car=root.effectiveVehicle(c),d=curveFor(car),run=root.MotorPhysics.simulateDistance(car,400,{trace:true,maxTime:90});
 $("dynoCarName").textContent=c.manufacturer+" "+c.name+" · "+c.year+" "+c.grade;
 $("dynoPeakPower").textContent=Math.round(d.peakPower.power)+" PS";$("dynoPeakTorque").textContent=Math.round(d.peakTorque.torque)+" Nm";$("dynoPeakRpm").textContent=d.peakTorque.rpm.toLocaleString()+" rpm";
 $("dynoRun").textContent=run.complete?run.time.toFixed(3)+" s":"計測不可";$("dynoTrap").textContent=run.trapSpeed.toFixed(1)+" km/h";$("dynoZero").textContent=run.zeroTo100?run.zeroTo100.toFixed(2)+" s":"—";
 $("dynoNote").textContent="出力グラフは登録スペックと現在のセットアップから算出した推定曲線。400mは現在の物理モデルによるシミュレーションです。";draw();
}
root.renderDyno=render;
window.addEventListener("resize",()=>{if(document.getElementById("dyno")?.classList.contains("active"))draw()});
})(window);
