"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";

const SPOTS = [
  {
    id:"garolle",name:"Garolle",short:"Pyla-sur-Mer",icon:"🪨",
    fond:"Sable + enrochements (digue de pierres côté gauche)",
    saison:"Avr–Nov",
    windGood:["E","NE","SE","N","S"],windBad:["W","SW","NW"],
    tidalPref:"toutes",nightBonus:true,nightOnly:false,
    conseil:"Viser les enrochements à gauche — congre et dorade dans les cassures. Arénicole ou calamar pour la sole.",
  },
  {
    id:"lagune",name:"La Lagune",short:"La Teste / Salie",icon:"🌊",
    fond:"Sable fin, protégée par le Banc d'Arguin",
    saison:"Mai–Oct",
    windGood:["E","NE","SE","N","S"],windBad:["W","SW","NW"],
    tidalPref:"toutes",nightBonus:true,nightOnly:false,
    conseil:"Repérer les baïnes à marée basse, poser les cannes exactement là à la montée.",
  },
  {
    id:"wharf",name:"Le Wharf",short:"La Salie",icon:"🔩",
    fond:"Pont métallique 400m en mer — eau permanente",
    saison:"Toute l'année",
    windGood:["N","NE","E","SE","S","SW","W","NW"],windBad:[],
    tidalPref:"toutes",nightBonus:true,nightOnly:true,
    warning:"⚠️ Pêche de nuit uniquement — discrétion absolue.",
    conseil:"Épave du chariot à proximité = congres et bars. Appâts naturels, plombs lourds.",
  },
  {
    id:"jetee",name:"Jetée d'Eyrac",short:"Arcachon Bassin",icon:"⚓",
    fond:"Sable, eaux calmes du Bassin (rade ~25m de fond)",
    saison:"Printemps–Automne",
    windGood:["S","SE","SW","E","W","NW"],windBad:["N","NE"],
    tidalPref:"montante",nightBonus:true,nightOnly:false,
    tidalDetail:"Dorade/seiche actives 2h avant l'étale PM. Petit coeff = meilleur pour la dorade.",
    conseil:"Turlutte taille 2.5–3 pour seiches (mars–juin). Arénicole ou ver de vase pour daurades.",
  },
];

function windLabel(bf,dir){
  const dirFr={N:"du Nord",NE:"du Nord-Est",E:"d'Est",SE:"du Sud-Est",S:"du Sud",SW:"du Sud-Ouest",W:"d'Ouest",NW:"du Nord-Ouest"};
  const force=bf<=1?"Calme":bf===2?"Très légère brise":bf===3?"Petite brise":bf===4?"Jolie brise":bf===5?"Bonne brise":bf===6?"Vent frais":bf===7?"Grand frais ⚠️":"Coup de vent ⛔";
  const emoji=bf<=2?"🟢":bf<=4?"🟡":bf<=6?"🟠":"🔴";
  const kmh=bf<=1?"0–5 km/h":bf===2?"6–11 km/h":bf===3?"12–19 km/h":bf===4?"20–28 km/h":bf===5?"29–38 km/h":bf===6?"39–49 km/h":bf===7?"50–61 km/h":"62+ km/h";
  return{force,dir:dirFr[dir]||dir,emoji,kmh};
}

function scoreSpot(spot,{windDir,windBf,tidePhase,coeff,hour}){
  let s=50;const pros=[],cons=[];
  if(spot.windGood.includes(windDir)){s+=22;pros.push("Vent favorable");}
  else if(spot.windBad.includes(windDir)){s-=25;cons.push("Vent défavorable");}
  if(windBf>=7){s-=18;cons.push("Vent trop fort");}
  else if(windBf>=5){s-=8;cons.push("Vent soutenu");}
  else if(windBf<=2){s+=8;pros.push("Mer très calme");}
  const p=tidePhase.toLowerCase();
  if(spot.tidalPref==="montante"&&p.includes("montante")){s+=22;pros.push("Marée montante — idéal");}
  else if(spot.tidalPref==="toutes"){s+=5;}
  else{s-=8;cons.push("Marée pas optimale");}
  const h=parseInt(hour);
  const night=h<6||h>=21,golden=(h>=5&&h<=8)||(h>=18&&h<=21);
  if(spot.nightOnly&&!night){s-=30;cons.push("Spot de nuit uniquement");}
  if(golden){s+=10;pros.push("Heure dorée");}
  else if(night&&spot.nightBonus){s+=6;pros.push("Nuit favorable");}
  if(spot.id==="jetee"&&coeff<60){s+=6;pros.push("Petit coeff — eau calme");}
  if(spot.id==="jetee"&&coeff>=80){s-=5;cons.push("Fort coeff — courant");}
  if(["garolle","lagune"].includes(spot.id)&&coeff>=70){s+=5;pros.push("Bon coefficient");}
  return{score:Math.max(5,Math.min(98,s)),pros,cons};
}

function ScoreRing({score}){
  const r=22,circ=2*Math.PI*r,fill=(score/100)*circ;
  const color=score>=72?"#00ffb3":score>=50?"#f0b429":"#ff4d6d";
  const label=score>=75?"TOP":score>=58?"BON":score>=40?"MOY":"NON";
  return(
    <svg width="56" height="56" viewBox="0 0 56 56">
      <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5"/>
      <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="5"
        strokeDasharray={`${fill} ${circ}`} strokeLinecap="round" transform="rotate(-90 28 28)"
        style={{filter:`drop-shadow(0 0 5px ${color})`}}/>
      <text x="28" y="25" textAnchor="middle" fill={color} fontSize="11" fontWeight="800" fontFamily="sans-serif">{score}</text>
      <text x="28" y="36" textAnchor="middle" fill={color} fontSize="7" fontFamily="sans-serif">{label}</text>
    </svg>
  );
}

function TideGraph({heights,curve,points,tide}){
  if(!heights?.length)return null;
  const nowH=new Date().getHours();
  // Utiliser la courbe haute résolution si disponible (144 pts = lisse)
  const pts144 = curve && curve.length===144 ? curve : heights;
  const N = pts144.length;
  const min=Math.min(...pts144),max=Math.max(...pts144),range=max-min||1;
  const pathD=pts144.map((h,i)=>`${i===0?"M":"L"} ${(i/(N-1))*100} ${82-((h-min)/range)*72}`).join(" ");
  const fillD=pathD+` L 100 88 L 0 88 Z`;
  // Position "maintenant" sur la courbe haute résolution
  const nowIdx=Math.round((nowH/23)*(N-1));
  const nowX=(nowH/23)*100,nowY=82-((pts144[nowIdx]-min)/range)*72;
  const pmBm=(points||[]).map(p=>({...p,x:((p.h+p.m/60)/23)*100,y:82-((p.ht-min)/range)*72}));
  return(
    <div className={styles.tideGraph}>
      {/* Courbe SVG — propre, sans texte superposé */}
      <svg viewBox="0 0 100 90" preserveAspectRatio="none" className={styles.tideGraphSvg}>
        <defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.02"/>
          </linearGradient>
        </defs>
        <path d={fillD} fill="url(#wg)"/>
        <path d={pathD} fill="none" stroke="#00d4ff" strokeWidth="0.7" strokeLinecap="round"/>
        {/* Ligne "maintenant" */}
        <line x1={nowX} y1="0" x2={nowX} y2="88" stroke="#00d4ff" strokeWidth="0.5" strokeDasharray="2,1.5" opacity="0.6"/>
        <circle cx={nowX} cy={nowY} r="1.8" fill="#00d4ff" style={{filter:"drop-shadow(0 0 2px #00d4ff)"}}/>
        {/* Juste les points PM/BM — sans texte sur la courbe */}
        {pmBm.map((p,i)=>(
          <circle key={i} cx={p.x} cy={p.y} r="2"
            fill={p.type==="PM"?"#00ffb3":"#f0b429"}
            style={{filter:`drop-shadow(0 0 2px ${p.type==="PM"?"#00ffb3":"#f0b429"})`}}/>
        ))}
      </svg>

      {/* Axe X */}
      <div className={styles.tideXAxis}>
        {[0,6,12,18,23].map(h=>(
          <span key={h} style={{left:`${(h/23)*100}%`}}>{h}h</span>
        ))}
      </div>

      {/* Cartes PM/BM sous le graphique — propres et lisibles */}
      <div className={styles.tideEvents}>
        {pmBm.sort((a,b)=>(a.h*60+a.m)-(b.h*60+b.m)).map((p,i)=>(
          <div key={i} className={styles.tideEvent} style={{borderColor:p.type==="PM"?"#00ffb3":"#f0b429"}}>
            <div className={styles.tideEventType} style={{color:p.type==="PM"?"#00ffb3":"#f0b429"}}>
              {p.type==="PM"?"⬆ PM":"⬇ BM"}
            </div>
            <div className={styles.tideEventTime}>{p.h}h{String(p.m).padStart(2,"0")}</div>
            <div className={styles.tideEventHt}>{p.ht.toFixed(2)}m</div>
          </div>
        ))}
      </div>

      <div className={styles.tideNow}>
        Maintenant : <strong>{tide.phase}</strong> · {heights[new Date().getHours()]?.toFixed(2)}m · Coeff <strong>{tide.coeff}</strong>
      </div>
    </div>
  );
}

function SpotCard({spot,result,rank,meteo}){
  const [open,setOpen]=useState(rank===1);
  return(
    <div className={`${styles.spotCard} ${rank===1?styles.spotTop:""}`} onClick={()=>setOpen(o=>!o)}>
      <div className={styles.scRow}>
        <div className={styles.scRank} style={{color:rank===1?"#00ffb3":"var(--muted)"}}>{rank===1?"★":`#${rank}`}</div>
        <div className={styles.scIcon}>{spot.icon}</div>
        <div className={styles.scMeta}>
          <div className={styles.scName}>{spot.name}</div>
          <div className={styles.scSub}>{spot.short} · {spot.saison}</div>
        </div>
        {meteo && <div className={styles.scWeather} title={meteo.label}>{meteo.icon}</div>}
        <ScoreRing score={result.score}/>
        <div className={`${styles.scChevron} ${open?styles.scChevronOpen:""}`}>›</div>
      </div>
      {open&&(
        <div className={styles.scBody}>
          {spot.warning&&<div className={styles.scWarn}>{spot.warning}</div>}

          {/* Météo locale du spot */}
          {meteo&&(
            <div className={styles.spotMeteoGrid}>
              <div className={styles.spotMeteoItem}>
                <div className={styles.smiIcon}>{meteo.icon}</div>
                <div className={styles.smiLabel}>{meteo.label}</div>
              </div>
              {meteo.temp&&<div className={styles.spotMeteoItem}>
                <div className={styles.smiIcon}>🌡️</div>
                <div className={styles.smiLabel}>{meteo.temp}°C</div>
              </div>}
              {meteo.visibility&&<div className={styles.spotMeteoItem}>
                <div className={styles.smiIcon}>👁️</div>
                <div className={styles.smiLabel}>Visib. {meteo.visibility}km</div>
              </div>}
              {meteo.waveH&&<div className={styles.spotMeteoItem}>
                <div className={styles.smiIcon}>🌊</div>
                <div className={styles.smiLabel}>Houle {meteo.waveH}m {meteo.waveDir||""}</div>
              </div>}
              {meteo.precip>0&&<div className={styles.spotMeteoItem}>
                <div className={styles.smiIcon}>🌧️</div>
                <div className={styles.smiLabel}>{meteo.precip}mm</div>
              </div>}
            </div>
          )}

          <div className={styles.scFond}>⚓ {spot.fond}</div>

          {/* Espèces actives ce mois */}
          {meteo?.species?.length>0&&(
            <div className={styles.scSpecies}>
              🎣 <strong>Ce mois :</strong> {meteo.species.join(", ")}
            </div>
          )}

          <div className={styles.scTags}>
            {result.pros.map((p,i)=><span key={i} className={styles.tagG}>✓ {p}</span>)}
            {result.cons.map((c,i)=><span key={i} className={styles.tagW}>⚠ {c}</span>)}
          </div>
          <div className={styles.scConseil}>💡 {spot.conseil}</div>
          {spot.tidalDetail&&<div className={styles.scTidal}>🌊 {spot.tidalDetail}</div>}
        </div>
      )}
    </div>
  );
}

function ForecastCard({forecast,sunrise,sunset}){
  if(!forecast?.length)return null;
  const days=["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];
  return(
    <div className={styles.forecastCard}>
      {sunrise&&sunset&&(
        <div className={styles.sunRow}>
          <span>🌅 Lever {sunrise}</span>
          <span>🌇 Coucher {sunset}</span>
        </div>
      )}
      <div className={styles.forecastRow}>
        {forecast.map((day,i)=>{
          const d=day.date?new Date(day.date):null;
          const dayName=d?days[d.getDay()]:`J+${i+1}`;
          return(
            <div key={i} className={styles.forecastDay}>
              <div className={styles.fdDay}>{dayName}</div>
              <div className={styles.fdIcon}>{day.icon}</div>
              <div className={styles.fdLabel}>{day.label}</div>
              {day.tMax&&<div className={styles.fdTemp}>{day.tMin}°–{day.tMax}°</div>}
              {day.precip>0&&<div className={styles.fdPrecip}>💧{day.precip}mm</div>}
              {day.windMax&&<div className={styles.fdWind}>💨{day.windMax}m/s</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AlertsBanner({alerts}){
  if(!alerts?.length)return null;
  return(
    <div className={styles.alertsBanner}>
      {alerts.map((a,i)=>(
        <div key={i} className={`${styles.alert} ${styles["alert_"+a.type]}`}>{a.msg}</div>
      ))}
    </div>
  );
}

export default function Home(){
  const [data,setData]=useState(null);
  const [results,setResults]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
  const [lastUpdate,setLastUpdate]=useState(null);
  const hour=new Date().getHours();

  async function load(){
    setLoading(true);setError(null);
    try{
      const res=await fetch("/api/conditions");
      if(!res.ok)throw new Error();
      const d=await res.json();
      setData(d);
      const scored=SPOTS.map(spot=>({
        spot,result:scoreSpot(spot,{windDir:d.wind.dir,windBf:d.wind.bf,tidePhase:d.tide.phase,coeff:d.tide.coeff,hour})
      })).sort((a,b)=>b.result.score-a.result.score);
      setResults(scored);
      setLastUpdate(new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}));
    }catch(e){setError("Erreur de chargement.");}
    setLoading(false);
  }

  useEffect(()=>{load();},[]);

  const best=results[0];
  const bestColor=best?(best.result.score>=72?"#00ffb3":best.result.score>=50?"#f0b429":"#ff4d6d"):"#fff";
  const wl=data?windLabel(data.wind.bf,data.wind.dir):null;

  return(
    <main className={styles.main}>
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <div className={styles.logo}>🎣 <span>PÊCHE</span> ARCACHON</div>
            <div className={styles.logoSub}>Surf casting · Conditions en direct</div>
          </div>
          <button className={styles.refreshBtn} onClick={load}>↺ Actualiser</button>
        </div>
        {lastUpdate&&<div className={styles.lastUpdate}>Mis à jour à {lastUpdate}</div>}
      </div>

      {loading&&(
        <div className={styles.loadingWrap}>
          <div className={styles.loadingIco}>🌊</div>
          <div className={styles.loadingTxt}>Chargement en cours...</div>
        </div>
      )}

      {error&&!loading&&(
        <div className={styles.errorBox}>{error}<button className={styles.retryBtn} onClick={load}>Réessayer</button></div>
      )}

      {!loading&&!error&&data&&results.length>0&&(
        <>
          {/* Alertes en premier */}
          <AlertsBanner alerts={data.alerts}/>

          {/* Banner meilleur spot */}
          <div className={styles.banner}>
            <div className={styles.bannerLabel}>Meilleur spot maintenant</div>
            <div className={styles.bannerSpot} style={{color:bestColor}}>{best.spot.icon} {best.spot.name}</div>
            <div className={styles.bannerScore} style={{color:bestColor}}>
              Score {best.result.score}/100 — {best.result.score>=72?"Conditions excellentes":best.result.score>=55?"Bonnes conditions":best.result.score>=40?"Conditions moyennes":"Conditions difficiles"}
            </div>
            <div className={styles.statRow}>
              <div className={styles.statPill}><div className={styles.statVal}>{wl?.emoji}</div><div className={styles.statLbl}>Vent</div></div>
              <div className={styles.statPill}><div className={styles.statVal} style={{fontSize:"0.9rem"}}>{wl?.force}</div><div className={styles.statLbl}>{wl?.dir}</div></div>
              <div className={styles.statPill}><div className={styles.statVal}>{wl?.kmh}</div><div className={styles.statLbl}>Vitesse</div></div>
              <div className={styles.statPill}><div className={styles.statVal}>{data.tide.current?.toFixed(1)}m</div><div className={styles.statLbl}>Marée</div></div>
              <div className={styles.statPill}><div className={styles.statVal}>{data.tide.coeff}</div><div className={styles.statLbl}>Coeff</div></div>
            </div>
          </div>

          {/* Lune + soleil + prévisions */}
          <div className={styles.condCard}>
            <div className={styles.condTitle}>Astronomie & prévisions</div>
            <div className={styles.moonRow}>
              <span className={styles.moonLabel}>{data.moon?.label}</span>
              {data.sunrise&&<span className={styles.sunInfo}>🌅 {data.sunrise}</span>}
              {data.sunset&&<span className={styles.sunInfo}>🌇 {data.sunset}</span>}
            </div>
            <ForecastCard forecast={data.forecast} sunrise={data.sunrise} sunset={data.sunset}/>
          </div>

          {/* Vent */}
          <div className={styles.condCard}>
            <div className={styles.condTitle}>Vent & conditions marines</div>
            <div className={styles.windMain}>
              <div className={styles.windArrowWrap}>
                <div className={styles.windArrow} style={{transform:`rotate(${["N","NE","E","SE","S","SW","W","NW"].indexOf(data.wind.dir)*45}deg)`,color:wl?.emoji==="🟢"?"#00ffb3":wl?.emoji==="🟡"?"#f0b429":wl?.emoji==="🟠"?"#ff8c00":"#ff4d6d"}}>↑</div>
                <div style={{fontSize:"0.7rem",fontWeight:700,color:"var(--accent)"}}>{data.wind.dir}</div>
              </div>
              <div className={styles.windInfo}>
                <div className={styles.windForce}>{wl?.emoji} {wl?.force}</div>
                <div className={styles.windDir2}>{wl?.dir}</div>
                <div className={styles.windMs}>{data.wind.ms} m/s · {wl?.kmh}</div>
                {data.wind.waveH&&<div className={styles.windMs}>🌊 Houle {data.wind.waveH}m</div>}
              </div>
            </div>
            <div className={styles.windForecastTitle} style={{marginTop:12}}>Prévision 8 heures</div>
            <div className={styles.windForecastRow}>
              {data.wind.next?.map((n,i)=>{
                const wl2=windLabel(n.bf,n.dir);
                return(
                  <div key={i} className={styles.windForecastItem}>
                    <div className={styles.wfHour}>{n.hour}h</div>
                    <div className={styles.wfDir}>{n.dir}</div>
                    <div className={styles.wfEmoji}>{wl2.emoji}</div>
                    <div className={styles.wfDesc}>{wl2.force.split(" ")[0]}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Marée */}
          <div className={styles.condCard}>
            <div className={styles.condTitle}>Marées du jour — Arcachon</div>
            <TideGraph heights={data.tide.heights} curve={data.tide.curve} points={data.tide.points} tide={data.tide}/>
          </div>

          {/* Spots */}
          <div className={styles.spotsTitle}>Classement de tes spots</div>
          {results.map((r,i)=>(
            <SpotCard key={r.spot.id} spot={r.spot} result={r.result} rank={i+1}
              meteo={data.spotsMeteo?.[r.spot.id]}/>
          ))}
        </>
      )}
    </main>
  );
}
