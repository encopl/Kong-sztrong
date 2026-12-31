import '../styles/kong-evolution.css'
import { KONG_RANKS, kongProgress } from '../lib/kong-ranks.js'
export default function KongEvolution({S}) {
 const p=kongProgress(S)
 return <details className="card kong-evolution" aria-label="Kong Evolution">
  <summary className="row between" style={{alignItems:'center'}}><div><div className="small dim">EWOLUCJA KONGA</div><h2 style={{margin:'4px 0'}}>20 rang Konga ▾</h2></div><span className="tag">Poz. {p.level}/99</span></summary>
  <div className="kong-evolution-grid">{KONG_RANKS.map((r,i)=><div key={r.id} className={'kong-evolution-item'+(p.level>=r.min?' unlocked':' locked')+(p.rank.id===r.id?' current':'')} style={{'--rank-color':r.color}}>
   <div className="kong-evolution-icon"><img src={r.image} alt={r.name} loading="lazy"/></div>
   <div className="kong-evolution-name">{r.name}</div><div className="small dim">Poziom {r.min===r.max?r.min:r.min+'–'+r.max}</div>
   <div className="kong-evolution-state">{p.level>=r.min?'✓':'#'+(i+1)}</div>
  </div>)}</div>
  <div className="small dim" style={{marginTop:10}}>Od Baby Konga do KONG SZTRONG. Rangi odblokowują się wraz z poziomem treningowym.</div>
 </details>
}