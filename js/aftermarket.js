(function(root){
"use strict";
const PARTS=[
{id:"ecu_stage1",cat:"ECU / 電子制御",name:"スポーツECU Stage 1",brand:"Apex Works",slot:"ecu",price:85000,power:1.06,torque:1.05,weight:0,desc:"点火・燃調・スロットルを最適化。NA/過給車向け。"},
{id:"ecu_standalone",cat:"ECU / 電子制御",name:"フルコン ECU",brand:"Circuit Lab",slot:"ecu",price:198000,power:1.12,torque:1.1,weight:1,desc:"自由度の高い燃調・点火制御。"},
{id:"piggyback",cat:"ECU / 電子制御",name:"サブコン",brand:"Torque Link",slot:"ecu",price:68000,power:1.035,torque:1.03,weight:0,desc:"純正ECUに追加する補正ユニット。"},
{id:"turbo_small",cat:"過給機",name:"ボルトオンターボ 小径",brand:"Boost Craft",slot:"forced",price:420000,forced:"turbo",power:1.28,torque:1.24,weight:18,desc:"低回転レスポンス重視。"},
{id:"turbo_large",cat:"過給機",name:"大容量ターボキット",brand:"Boost Craft",slot:"forced",price:680000,forced:"turbo",power:1.48,torque:1.34,weight:27,desc:"高回転・高出力重視。"},
{id:"supercharger",cat:"過給機",name:"遠心式スーパーチャージャー",brand:"Rotary Air",slot:"forced",price:590000,forced:"supercharger",power:1.32,torque:1.22,weight:24,desc:"回転上昇に合わせて過給。"},
{id:"intercooler",cat:"過給機",name:"大容量インタークーラー",brand:"CoolCore",slot:"intercooler",price:128000,power:1.035,torque:1.03,weight:5,desc:"吸気温度上昇を抑える。"},
{id:"intake_panel",cat:"吸気",name:"高効率純正交換エアフィルター",brand:"AirFlow",slot:"intake",price:12000,power:1.008,torque:1.005,weight:0,desc:"純正ボックス対応の交換フィルター。"},
{id:"intake_cold",cat:"吸気",name:"コールドエアインテーク",brand:"AirFlow",slot:"intake",price:68000,power:1.025,torque:1.018,weight:2,desc:"吸気抵抗を低減。"},
{id:"throttle",cat:"吸気",name:"大径スロットルボディ",brand:"FlowTech",slot:"throttle",price:89000,power:1.018,torque:1.012,weight:1,desc:"吸気流量を拡大。"},
{id:"manifold",cat:"排気",name:"等長エキゾーストマニホールド",brand:"Exhaust Lab",slot:"exhaust",price:145000,power:1.035,torque:1.025,weight:-2,desc:"排気干渉を抑え流量を改善。"},
{id:"downpipe",cat:"排気",name:"スポーツフロントパイプ",brand:"Exhaust Lab",slot:"downpipe",price:78000,power:1.025,torque:1.018,weight:-1,desc:"排気抵抗を低減。"},
{id:"catalyst",cat:"排気",name:"高流量スポーツ触媒",brand:"CleanFlow",slot:"catalyst",price:98000,power:1.018,torque:1.012,weight:-1,desc:"排気効率と浄化性能の両立を狙う。"},
{id:"muffler",cat:"排気",name:"スポーツマフラー",brand:"Sound Forge",slot:"muffler",price:118000,power:1.018,torque:1.01,weight:-4,desc:"低背圧設計のリアマフラー。"},
{id:"camshaft",cat:"エンジン内部",name:"ハイカムシャフト",brand:"Valve Motion",slot:"cam",price:168000,power:1.07,torque:1.025,weight:1,desc:"高回転域の充填効率を高める。"},
{id:"piston",cat:"エンジン内部",name:"鍛造ピストンキット",brand:"Forged Core",slot:"internal",price:248000,power:1.04,torque:1.04,weight:2,desc:"高負荷・高温に対応する内部強化。"},
{id:"conrod",cat:"エンジン内部",name:"強化コンロッド",brand:"Forged Core",slot:"rods",price:198000,power:1.025,torque:1.03,weight:1,desc:"高出力化に向けた回転系強化。"},
{id:"clutch",cat:"駆動系",name:"強化クラッチ",brand:"Drive Works",slot:"clutch",price:98000,power:1.01,torque:1.025,weight:-1,desc:"高トルクに対応。"},
{id:"flywheel",cat:"駆動系",name:"軽量フライホイール",brand:"Drive Works",slot:"flywheel",price:78000,power:1.012,torque:1.005,weight:-5,desc:"回転慣性を低減。"},
{id:"lsd",cat:"駆動系",name:"機械式LSD 1.5way",brand:"Traction Pro",slot:"lsd",price:168000,power:1,torque:1,weight:7,grip:0.05,desc:"駆動輪のトラクションを改善。"},
{id:"gearset",cat:"駆動系",name:"クロスミッション",brand:"Gear Ratio",slot:"gearbox",price:280000,power:1.01,torque:1,weight:4,desc:"加速重視のギア比セット。"},
{id:"coilover",cat:"サスペンション",name:"全長調整式車高調",brand:"Street Spec",slot:"suspension",price:198000,power:1,torque:1,weight:-3,grip:0.035,desc:"車高・減衰力調整に対応。"},
{id:"spring",cat:"サスペンション",name:"スポーツスプリング",brand:"Street Spec",slot:"spring",price:58000,power:1,torque:1,weight:-2,grip:0.015,desc:"ロールを抑えるバネレート。"},
{id:"stabilizer",cat:"サスペンション",name:"強化スタビライザー",brand:"Chassis Tune",slot:"stabilizer",price:68000,power:1,torque:1,weight:1,grip:0.012,desc:"左右輪のロール差を制御。"},
{id:"bushing",cat:"サスペンション",name:"強化ブッシュセット",brand:"Chassis Tune",slot:"bushing",price:48000,power:1,torque:1,weight:1,grip:0.01,desc:"サスペンション支持部の剛性を向上。"},
{id:"brake_pad",cat:"ブレーキ",name:"スポーツブレーキパッド",brand:"StopTech",slot:"pad",price:38000,power:1,torque:1,weight:0,brake:0.08,desc:"高温域の制動安定性を向上。"},
{id:"brake_rotor",cat:"ブレーキ",name:"スリットローター",brand:"StopTech",slot:"rotor",price:88000,power:1,torque:1,weight:1,brake:0.06,desc:"放熱性と初期制動を改善。"},
{id:"caliper",cat:"ブレーキ",name:"対向4ポットキャリパー",brand:"StopTech",slot:"caliper",price:198000,power:1,torque:1,weight:2,brake:0.12,desc:"制動力とコントロール性を向上。"},
{id:"street_tire",cat:"タイヤ / ホイール",name:"ハイグリップラジアル",brand:"Grip Zone",slot:"tire",price:128000,power:1,torque:1,weight:0,grip:0.08,desc:"ストリート・スポーツ走行向け。"},
{id:"semi_slick",cat:"タイヤ / ホイール",name:"セミスリックタイヤ",brand:"Grip Zone",slot:"tire",price:198000,power:1,torque:1,weight:1,grip:0.15,desc:"高温域で高いグリップを発揮。"},
{id:"forged_wheel",cat:"タイヤ / ホイール",name:"鍛造軽量ホイール",brand:"Wheel Works",slot:"wheel",price:248000,power:1,torque:1,weight:-12,grip:0.01,desc:"バネ下重量を低減。"},
{id:"radiator",cat:"冷却",name:"大容量アルミラジエーター",brand:"CoolCore",slot:"radiator",price:98000,power:1.015,torque:1.01,weight:2,desc:"冷却余裕度を拡大。"},
{id:"oilcooler",cat:"冷却",name:"オイルクーラーキット",brand:"CoolCore",slot:"oilcooler",price:78000,power:1.008,torque:1.008,weight:3,desc:"油温上昇を抑制。"},
{id:"front_lip",cat:"エアロ",name:"フロントアンダースポイラー",brand:"Aero Form",slot:"frontaero",price:68000,power:1,torque:1,weight:2,aero:0.025,desc:"高速域のフロントリフトを低減。"},
{id:"gt_wing",cat:"エアロ",name:"GTウイング",brand:"Aero Form",slot:"rearaero",price:128000,power:1,torque:1,weight:5,aero:0.045,desc:"高速域のダウンフォースを増加。"},
{id:"hood",cat:"軽量化",name:"カーボンボンネット",brand:"Carbon Craft",slot:"hood",price:168000,power:1,torque:1,weight:-9,desc:"フロント部の重量を削減。"},
{id:"seats",cat:"軽量化",name:"フルバケットシート",brand:"Safety Seat",slot:"seat",price:98000,power:1,torque:1,weight:-14,desc:"シート交換による軽量化。"},
{id:"interior",cat:"軽量化",name:"内装軽量化パッケージ",brand:"Race Prep",slot:"interior",price:150000,power:1,torque:1,weight:-35,desc:"快適装備を一部撤去する競技向け仕様。"}
];
function getParts(){return PARTS.map(p=>({...p}))}
function apply(car){
 const c=JSON.parse(JSON.stringify(car));const installed=Array.isArray(c.aftermarket)?c.aftermarket:[];
 let power=1,torque=1,weight=0,grip=0,aero=0;
 for(const id of installed){const p=PARTS.find(x=>x.id===id);if(!p)continue;power*=p.power||1;torque*=p.torque||1;weight+=p.weight||0;grip+=p.grip||0;aero+=p.aero||0;}
 c.engine.power=Math.max(1,Number(c.engine.power)*power);c.engine.torque=Math.max(1,Number(c.engine.torque)*torque);
 c.weight=Math.max(200,Number(c.weight)+weight);
 c.setup={...(c.setup||{}),tires:Number(c.setup?.tires||0)+grip*100,aero:Number(c.setup?.aero||0)+aero*100};
 return c;
}
root.AftermarketLab={getParts,apply};
if(typeof module!=="undefined"&&module.exports)module.exports=root.AftermarketLab;
})(typeof globalThis!=="undefined"?globalThis:this);
