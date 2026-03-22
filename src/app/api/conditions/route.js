export const dynamic = "force-dynamic";

const STORMGLASS_KEY = "246e5776-2631-11f1-9211-0242ac120003-246e57da-2631-11f1-9211-0242ac120003";

// ── Spots avec coordonnées GPS précises ──────────────────────────
const SPOTS_GEO = {
  garolle: { lat: 44.572, lon: -1.218 },
  lagune:  { lat: 44.585, lon: -1.205 },
  wharf:   { lat: 44.548, lon: -1.235 },
  jetee:   { lat: 44.662, lon: -1.168 },
};

// ── Espèces actives par mois ─────────────────────────────────────
const SPECIES_SEASON = {
  garolle: {
    1:["Congre","Sole"],2:["Congre","Sole"],3:["Sole","Daurade grise","Bar"],
    4:["Sole","Daurade royale","Bar","Maigre"],5:["Sole","Daurade royale","Bar","Maigre","Congre"],
    6:["Daurade royale","Bar","Maigre","Sole"],7:["Daurade royale","Bar","Maigre","Sole"],
    8:["Daurade royale","Bar","Maigre","Sole"],9:["Bar","Maigre","Daurade royale","Sole"],
    10:["Bar","Congre","Sole","Daurade grise"],11:["Congre","Sole","Bar"],12:["Congre","Sole"],
  },
  lagune: {
    1:["Sole","Plie"],2:["Sole","Plie"],3:["Bar","Sole","Orphie"],
    4:["Bar","Sole","Daurade grise","Orphie"],5:["Bar","Sole","Daurade grise","Orphie","Raie"],
    6:["Bar","Sole","Orphie"],7:["Bar","Sole","Orphie"],8:["Bar","Sole","Orphie"],
    9:["Bar","Sole","Daurade grise"],10:["Bar","Sole","Plie"],11:["Sole","Plie"],12:["Sole","Plie"],
  },
  wharf: {
    1:["Congre","Bar"],2:["Congre","Bar"],3:["Bar","Congre","Mulet"],
    4:["Bar","Maigre","Congre"],5:["Bar","Maigre","Daurade"],6:["Bar","Maigre","Mulet"],
    7:["Bar","Maigre","Mulet"],8:["Bar","Maigre","Mulet"],9:["Bar","Maigre","Daurade"],
    10:["Bar","Congre","Daurade"],11:["Congre","Bar"],12:["Congre","Bar"],
  },
  jetee: {
    1:["Mulet","Bar"],2:["Mulet","Bar"],3:["Seiche","Daurade grise","Bar"],
    4:["Seiche","Daurade grise","Daurade royale"],5:["Seiche","Daurade grise","Daurade royale","Bar"],
    6:["Daurade grise","Bar","Mulet"],7:["Daurade grise","Bar","Mulet"],
    8:["Daurade grise","Bar","Mulet"],9:["Daurade royale","Bar","Seiche"],
    10:["Daurade royale","Bar","Mulet"],11:["Mulet","Bar"],12:["Mulet","Bar"],
  },
};

// ── Fallback marées ───────────────────────────────────────────────
const TIDES_FALLBACK = {
  "2026-03-22":{pts:[{h:1,m:6,ht:0.2,type:"BM"},{h:7,m:20,ht:4.4,type:"PM"},{h:13,m:29,ht:0.3,type:"BM"},{h:19,m:37,ht:4.2,type:"PM"}],coeff:103},
  "2026-03-23":{pts:[{h:1,m:49,ht:0.3,type:"BM"},{h:8,m:1,ht:4.1,type:"PM"},{h:14,m:12,ht:0.6,type:"BM"},{h:20,m:19,ht:4.0,type:"PM"}],coeff:94},
  "2026-03-24":{pts:[{h:2,m:37,ht:0.6,type:"BM"},{h:8,m:49,ht:3.9,type:"PM"},{h:15,m:1,ht:0.9,type:"BM"},{h:21,m:11,ht:3.8,type:"PM"}],coeff:81},
  "2026-03-25":{pts:[{h:3,m:32,ht:1.0,type:"BM"},{h:9,m:53,ht:3.6,type:"PM"},{h:15,m:59,ht:1.3,type:"BM"},{h:22,m:24,ht:3.6,type:"PM"}],coeff:67},
  "2026-03-26":{pts:[{h:4,m:41,ht:1.3,type:"BM"},{h:11,m:31,ht:3.3,type:"PM"},{h:17,m:13,ht:1.6,type:"BM"},{h:23,m:30,ht:3.2,type:"PM"}],coeff:52},
  "2026-03-27":{pts:[{h:0,m:10,ht:3.4,type:"PM"},{h:6,m:6,ht:1.4,type:"BM"},{h:13,m:14,ht:3.3,type:"PM"},{h:18,m:41,ht:1.6,type:"BM"}],coeff:44},
  "2026-03-28":{pts:[{h:1,m:43,ht:3.6,type:"PM"},{h:7,m:36,ht:1.3,type:"BM"},{h:14,m:30,ht:3.5,type:"PM"},{h:20,m:4,ht:1.4,type:"BM"}],coeff:39},
  "2026-03-29":{pts:[{h:2,m:50,ht:3.8,type:"PM"},{h:9,m:47,ht:1.1,type:"BM"},{h:16,m:25,ht:3.7,type:"PM"},{h:22,m:5,ht:1.1,type:"BM"}],coeff:49},
  "2026-03-30":{pts:[{h:4,m:42,ht:4.0,type:"PM"},{h:10,m:38,ht:0.8,type:"BM"},{h:17,m:9,ht:3.9,type:"PM"},{h:22,m:53,ht:0.8,type:"BM"}],coeff:63},
  "2026-03-31":{pts:[{h:5,m:25,ht:4.2,type:"PM"},{h:11,m:21,ht:0.6,type:"BM"},{h:17,m:46,ht:4.0,type:"PM"},{h:23,m:34,ht:0.6,type:"BM"}],coeff:76},
  "2026-04-01":{pts:[{h:3,m:58,ht:4.0,type:"PM"},{h:9,m:56,ht:0.8,type:"BM"},{h:16,m:29,ht:4.0,type:"PM"},{h:22,m:12,ht:0.8,type:"BM"}],coeff:63},
  "2026-04-02":{pts:[{h:4,m:44,ht:4.2,type:"PM"},{h:10,m:42,ht:0.5,type:"BM"},{h:17,m:10,ht:4.1,type:"PM"},{h:22,m:56,ht:0.5,type:"BM"}],coeff:78},
  "2026-04-03":{pts:[{h:5,m:24,ht:4.4,type:"PM"},{h:11,m:22,ht:0.3,type:"BM"},{h:17,m:45,ht:4.2,type:"PM"},{h:23,m:35,ht:0.4,type:"BM"}],coeff:90},
  "2026-04-04":{pts:[{h:6,m:0,ht:4.4,type:"PM"},{h:12,m:0,ht:0.3,type:"BM"},{h:18,m:18,ht:4.2,type:"PM"},{h:23,m:55,ht:0.3,type:"BM"}],coeff:96},
  "2026-04-05":{pts:[{h:0,m:13,ht:0.3,type:"BM"},{h:6,m:32,ht:4.4,type:"PM"},{h:12,m:35,ht:0.3,type:"BM"},{h:18,m:47,ht:4.2,type:"PM"}],coeff:99},
  "2026-04-06":{pts:[{h:0,m:49,ht:0.3,type:"BM"},{h:7,m:3,ht:4.3,type:"PM"},{h:13,m:10,ht:0.4,type:"BM"},{h:19,m:16,ht:4.1,type:"PM"}],coeff:98},
  "2026-04-07":{pts:[{h:1,m:24,ht:0.5,type:"BM"},{h:7,m:32,ht:4.1,type:"PM"},{h:13,m:43,ht:0.6,type:"BM"},{h:19,m:44,ht:4.0,type:"PM"}],coeff:93},
  "2026-04-08":{pts:[{h:1,m:59,ht:0.7,type:"BM"},{h:8,m:1,ht:4.0,type:"PM"},{h:14,m:18,ht:0.9,type:"BM"},{h:20,m:14,ht:3.8,type:"PM"}],coeff:83},
  "2026-04-09":{pts:[{h:2,m:36,ht:1.0,type:"BM"},{h:8,m:33,ht:3.7,type:"PM"},{h:14,m:53,ht:1.2,type:"BM"},{h:20,m:48,ht:3.6,type:"PM"}],coeff:70},
  "2026-04-10":{pts:[{h:3,m:15,ht:1.3,type:"BM"},{h:9,m:11,ht:3.5,type:"PM"},{h:15,m:34,ht:1.5,type:"BM"},{h:21,m:31,ht:3.4,type:"PM"}],coeff:57},
};

function getKey(now){
  return now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
}

function buildHeights(pts){
  const s=[...pts].sort((a,b)=>(a.h*60+a.m)-(b.h*60+b.m));
  // 144 points = toutes les 10 minutes -> courbe très lisse
  const STEPS = 144;
  const curve = Array.from({length:STEPS},(_,i)=>{
    const tMin = (i/STEPS)*24*60; // minutes depuis minuit
    let lo=s[s.length-1],hi=s[0];
    for(let j=0;j<s.length-1;j++){
      const loMin=s[j].h*60+s[j].m, hiMin=s[j+1].h*60+s[j+1].m;
      if(tMin>=loMin&&tMin<hiMin){lo=s[j];hi=s[j+1];break;}
    }
    const loMin=(lo.h*60+lo.m), hiMin=(hi.h*60+hi.m);
    const span=((hiMin-loMin)+1440)%1440||360;
    const elapsed=(tMin-loMin+1440)%1440;
    const mu=(1-Math.cos(Math.min(1,elapsed/span)*Math.PI))/2;
    return parseFloat((lo.ht+(hi.ht-lo.ht)*mu).toFixed(3));
  });
  // Garder aussi les 24 valeurs horaires pour la logique existante
  const heights = Array.from({length:24},(_,i)=>curve[i*6]);
  heights._curve = curve; // courbe haute résolution
  return heights;
}

function toBf(ms){if(ms<0.3)return 0;if(ms<1.6)return 1;if(ms<3.4)return 2;if(ms<5.5)return 3;if(ms<8.0)return 4;if(ms<10.8)return 5;if(ms<13.9)return 6;if(ms<17.2)return 7;return 8;}
function toDir(d){return["N","NE","E","SE","S","SW","W","NW"][Math.round(d/45)%8];}

function weatherIcon(code){
  if(code===0)return"☀️";
  if(code<=2)return"🌤️";
  if(code<=3)return"☁️";
  if(code<=48)return"🌫️";
  if(code<=57)return"🌧️";
  if(code<=67)return"🌧️";
  if(code<=77)return"❄️";
  if(code<=82)return"🌦️";
  if(code<=99)return"⛈️";
  return"🌡️";
}
function weatherLabel(code){
  if(code===0)return"Ciel dégagé";
  if(code<=2)return"Peu nuageux";
  if(code<=3)return"Couvert";
  if(code<=48)return"Brouillard";
  if(code<=57)return"Bruine";
  if(code<=67)return"Pluie";
  if(code<=77)return"Neige";
  if(code<=82)return"Averses";
  if(code<=99)return"Orage";
  return"Variable";
}

// ── Phase de lune (calcul simplifié) ─────────────────────────────
function moonPhase(date){
  const known = new Date(2000,0,6); // Nouvelle lune connue
  const diff = (date - known) / (1000*60*60*24);
  const cycle = 29.53059;
  const phase = ((diff % cycle) + cycle) % cycle;
  if(phase<1.85)return{label:"🌑 Nouvelle lune",pct:0};
  if(phase<7.38)return{label:"🌒 Premier croissant",pct:phase/cycle};
  if(phase<9.22)return{label:"🌓 Premier quartier",pct:0.25};
  if(phase<14.76)return{label:"🌔 Gibbeuse croissante",pct:phase/cycle};
  if(phase<16.61)return{label:"🌕 Pleine lune",pct:1};
  if(phase<22.15)return{label:"🌖 Gibbeuse décroissante",pct:phase/cycle};
  if(phase<23.99)return{label:"🌗 Dernier quartier",pct:0.75};
  return{label:"🌘 Dernier croissant",pct:phase/cycle};
}

// ── Open-Meteo — météo globale + par spot ────────────────────────
async function fetchAllMeteo(hNow, now){
  const month = now.getMonth()+1;
  const baseUrl = "https://api.open-meteo.com/v1/forecast";
  const commonParams = "hourly=wind_speed_10m,wind_direction_10m,wave_height,wave_direction,weather_code,temperature_2m,visibility,precipitation&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&wind_speed_unit=ms&forecast_days=4&timezone=Europe%2FParis";

  // Appels parallèles pour chaque spot + global
  const spotIds = Object.keys(SPOTS_GEO);
  const urls = spotIds.map(id => {
    const {lat,lon} = SPOTS_GEO[id];
    return `${baseUrl}?latitude=${lat}&longitude=${lon}&${commonParams}`;
  });

  const results = await Promise.allSettled(urls.map(u => fetch(u,{cache:"no-store"}).then(r=>r.ok?r.json():null)));

  const spotsMeteo = {};
  spotIds.forEach((id, i) => {
    const d = results[i].status==="fulfilled" ? results[i].value : null;
    if(!d) { spotsMeteo[id] = null; return; }
    spotsMeteo[id] = {
      icon: weatherIcon(d.hourly.weather_code?.[hNow]??0),
      label: weatherLabel(d.hourly.weather_code?.[hNow]??0),
      temp: d.hourly.temperature_2m?.[hNow]?.toFixed(1)??null,
      visibility: d.hourly.visibility?.[hNow] ? Math.round(d.hourly.visibility[hNow]/1000) : null,
      waveH: d.hourly.wave_height?.[hNow]?.toFixed(1)??null,
      waveDir: d.hourly.wave_direction?.[hNow] ? toDir(d.hourly.wave_direction[hNow]) : null,
      precip: d.hourly.precipitation?.[hNow]?.toFixed(1)??null,
      species: SPECIES_SEASON[id]?.[month] || [],
      // Prévision 3 jours
      forecast: d.daily ? [1,2,3].map(day => ({
        date: d.daily.time?.[day],
        icon: weatherIcon(d.daily.weather_code?.[day]??0),
        label: weatherLabel(d.daily.weather_code?.[day]??0),
        tMax: d.daily.temperature_2m_max?.[day]?.toFixed(0)??null,
        tMin: d.daily.temperature_2m_min?.[day]?.toFixed(0)??null,
        precip: d.daily.precipitation_sum?.[day]?.toFixed(1)??null,
        windMax: d.daily.wind_speed_10m_max?.[day]?.toFixed(1)??null,
      })) : [],
      // Lever/coucher soleil (même pour tous les spots proches)
      sunrise: d.daily?.sunrise?.[0] ? new Date(d.daily.sunrise[0]).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}) : null,
      sunset: d.daily?.sunset?.[0] ? new Date(d.daily.sunset[0]).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}) : null,
    };
  });

  // Vent global (depuis garolle comme référence)
  const windData = results[0].status==="fulfilled" ? results[0].value : null;
  let wind = {ms:4.5,bf:3,dir:"NW",waveH:null,next:[],source:"fallback"};
  if(windData){
    const ws = windData.hourly.wind_speed_10m[hNow]??4;
    const wd = windData.hourly.wind_direction_10m[hNow]??270;
    const next=[];
    for(let i=0;i<=8;i++){
      const idx=hNow+i;
      if(idx<windData.hourly.wind_speed_10m.length){
        next.push({hour:(hNow+i)%24,ms:parseFloat((windData.hourly.wind_speed_10m[idx]??4).toFixed(1)),dir:toDir(windData.hourly.wind_direction_10m[idx]??270),bf:toBf(windData.hourly.wind_speed_10m[idx]??4)});
      }
    }
    wind={ms:parseFloat(ws.toFixed(1)),bf:toBf(ws),dir:toDir(wd),waveH:windData.hourly.wave_height?.[hNow]?.toFixed(1)??null,next,source:"open-meteo"};
  }

  return { wind, spotsMeteo };
}

// ── Stormglass marées ─────────────────────────────────────────────
async function fetchTidesStormglass(now){
  try{
    const start=new Date(now); start.setHours(0,0,0,0);
    const end=new Date(now); end.setHours(23,59,59,0);
    const url=`https://api.stormglass.io/v2/tide/extremes/point?lat=44.66&lng=-1.17&start=${start.toISOString()}&end=${end.toISOString()}`;
    const r=await fetch(url,{headers:{Authorization:STORMGLASS_KEY},cache:"no-store"});
    if(!r.ok)throw new Error("SG "+r.status);
    const data=await r.json();
    const extremes=data.data||[];
    if(extremes.length<2)throw new Error("pas assez");
    const pts=extremes.map(e=>{
      const d=new Date(e.time);
      return{h:d.getHours(),m:d.getMinutes(),ht:parseFloat((e.height+2.5).toFixed(2)),type:e.type==="high"?"PM":"BM"};
    });
    const highs=pts.filter(p=>p.type==="PM").map(p=>p.ht);
    const lows=pts.filter(p=>p.type==="BM").map(p=>p.ht);
    const amp=highs.length&&lows.length?Math.max(...highs)-Math.min(...lows):3;
    const coeff=Math.round(Math.max(20,Math.min(120,((amp-1.5)/(4.8-1.5))*100+20)));
    return{pts,coeff,source:"stormglass"};
  }catch(e){return null;}
}

// ── Alertes pêche ─────────────────────────────────────────────────
function buildAlerts(wind, tide, spotsMeteo){
  const alerts = [];
  // Danger
  if(wind.bf>=7) alerts.push({type:"danger",msg:"⛔ Vent dangereux (F"+wind.bf+") — ne pas sortir en mer"});
  if(wind.bf>=6) alerts.push({type:"warning",msg:"⚠️ Vent fort — conditions difficiles sur les plages exposées"});
  const hasOrage = Object.values(spotsMeteo).some(s=>s?.label?.includes("Orage"));
  if(hasOrage) alerts.push({type:"danger",msg:"⛈️ Orage prévu — annuler la sortie"});
  const hasPluie = Object.values(spotsMeteo).some(s=>s?.label?.includes("Pluie"));
  if(hasPluie) alerts.push({type:"info",msg:"🌧️ Pluie — les poissons sont souvent plus actifs"});
  // Favorable
  if(wind.bf<=3 && tide.coeff>=80) alerts.push({type:"good",msg:"✅ Conditions excellentes — fort coefficient et mer calme"});
  const h=new Date().getHours();
  if((h>=5&&h<=8)||(h>=18&&h<=21)) alerts.push({type:"good",msg:"🌅 Heure dorée — activité maximale des poissons"});
  if(tide.coeff>=95) alerts.push({type:"good",msg:"🌊 Très grand coefficient ("+tide.coeff+") — forts courants, poissons très actifs"});
  if(wind.bf<=2) alerts.push({type:"good",msg:"🟢 Mer très calme — parfait pour tous les spots"});
  return alerts;
}

// ── Handler ───────────────────────────────────────────────────────
export async function GET(){
  const now=new Date();
  const hNow=now.getHours();
  const key=getKey(now);
  const month=now.getMonth()+1;

  // Marées + météo en parallèle
  const [tidesResult, meteoResult] = await Promise.allSettled([
    fetchTidesStormglass(now),
    fetchAllMeteo(hNow, now),
  ]);

  const sg = tidesResult.status==="fulfilled" ? tidesResult.value : null;
  let pts, coeff, tideSource;
  if(sg){pts=sg.pts;coeff=sg.coeff;tideSource="stormglass";}
  else{const fb=TIDES_FALLBACK[key]||TIDES_FALLBACK["2026-03-22"];pts=fb.pts;coeff=fb.coeff;tideSource="fallback";}

  const heights=buildHeights(pts);
  const { wind, spotsMeteo } = meteoResult.status==="fulfilled" ? meteoResult.value : { wind:{ms:4.5,bf:3,dir:"NW",waveH:null,next:[]}, spotsMeteo:{} };

  const cur=heights[hNow];
  const nx=heights[Math.min(23,hNow+1)];
  const maxH=Math.max(...heights),minH=Math.min(...heights),rng=maxH-minH||1;
  const pct=(cur-minH)/rng;
  let phase;
  if(Math.abs(nx-cur)<0.04)phase=pct>0.5?"haute mer":"basse mer";
  else if(nx>cur)phase=pct>0.6?"haute montante":"montante";
  else phase=pct<0.4?"basse descendante":"descendante";

  const moon = moonPhase(now);
  const alerts = buildAlerts(wind, {coeff}, spotsMeteo);

  // Lever/coucher soleil depuis le premier spot dispo
  const firstSpot = Object.values(spotsMeteo).find(s=>s?.sunrise);
  const sunrise = firstSpot?.sunrise || null;
  const sunset = firstSpot?.sunset || null;

  // Prévision 3 jours depuis garolle
  const forecast = spotsMeteo.garolle?.forecast || [];

  // Courbe haute résolution pour le graphique
  const curve = heights._curve || heights;
  return Response.json({
    wind,
    tide:{heights,curve,points:pts,current:cur,phase,coeff,maxH,minH,source:tideSource},
    spotsMeteo,
    moon,
    alerts,
    sunrise,
    sunset,
    forecast,
    updatedAt:now.toISOString(),
  });
}
