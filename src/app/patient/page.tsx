"use client";
import { useState, ReactNode } from "react";

// ─── TYPES ───────────────────────────────────────────────────────────────────
type Page = "accueil" | "rendezVous" | "bilans" | "documents" | "parametres" | "notifications";

interface Document { icon: string; name: string; date: string; }
interface RDV { day: string; date: number; month?: string; year?: number; start: string; end: string; type: string; praticien: string; lieu: string; status?: "upcoming" | "completed" | "cancelled"; }
interface Notification { type: "confirmed" | "pending" | "cancelled" | "rescheduled"; title: string; desc: string; time: string; hasAction?: boolean; read?: boolean; }
interface Praticien { name: string; role: string; lieu: string; initials: string; color: string; }
interface Bilan { date: string; type: string; motif: string; praticien: string; }
interface DocFile { date: string; nom: string; type: string; praticien: string; }

// ─── DATA ────────────────────────────────────────────────────────────────────
const documents: Document[] = [
  { icon: "📋", name: "Bilan sanguin – Juillet 2025",        date: "11/09/2025" },
  { icon: "📄", name: "Ordonnance – Vitamines D3",           date: "02/09/2025" },
  { icon: "📝", name: "Compte rendu consultation Dr. ABBADI",date: "13/07/2025" },
  { icon: "🩻", name: "Résultats radio thorax",              date: "15/08/2025" },
  { icon: "📝", name: "Compte rendu consultation Dr. ABBADI",date: "13/07/2025" },
  { icon: "📄", name: "Certificat médical sportif",          date: "09/08/2025" },
  { icon: "📄", name: "Certificat médical sportif",          date: "09/08/2025" },
];

const rdvList: RDV[] = [
  { day:"Mar", date:15, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"Kinésithérapeute", praticien:"Emilie ACQUACALDA", lieu:"Clinique Saint-Honoré, Paris", status:"upcoming" },
  { day:"Ven", date:16, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"Kinésithérapeute", praticien:"Hendrik ABBINK",    lieu:"Clinique Saint-Honoré, Paris", status:"upcoming" },
  { day:"Lun", date:19, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"Kinésithérapeute", praticien:"Frédéric ADLERFLÜGER", lieu:"Clinique Saint-Honoré, Paris", status:"upcoming" },
];

const rdvPasses: RDV[] = [
  { day:"Mar", date:15, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Emilie ACQUACALDA", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
  { day:"Ven", date:16, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Hendrik ABBINK", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
  { day:"Lun", date:19, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Frédéric ADLERFLIGER", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
  { day:"Mar", date:15, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Emilie ACQUACALDA", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
  { day:"Ven", date:16, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Hendrik ABBINK", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
  { day:"Lun", date:19, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Frédéric ADLERFLIGER", lieu:"Clinique Saint-Honoré, Paris", status:"completed" },
];

const rdvAnnules: RDV[] = [
  { day:"Mar", date:15, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Emilie ACQUACALDA", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
  { day:"Ven", date:16, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Hendrik ABBINK", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
  { day:"Lun", date:19, month:"Sep", year:2025, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Frédéric ADLERFLIGER", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
  { day:"Mar", date:15, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Emilie ACQUACALDA", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
  { day:"Ven", date:16, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Hendrik ABBINK", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
  { day:"Lun", date:19, month:"Fév", year:2026, start:"09:00h", end:"10:00hr", type:"kinésithérapeute", praticien:"Frédéric ADLERFLIGER", lieu:"Clinique Saint-Honoré, Paris", status:"cancelled" },
];

const praticiens: Praticien[] = [
  { name:"Christine ALBERT",  role:"Kinésithérapeute", lieu:"Clinique Saint-Honoré, Paris", initials:"CA", color:"#7a9bbf" },
  { name:"Dr. Ariel AFLALO",  role:"Kinésithérapeute", lieu:"Clinique Saint-Honoré, Paris", initials:"AA", color:"#8fb5a0" },
  { name:"Dr. Yacin ALLAM",   role:"Kinésithérapeute", lieu:"Clinique Saint-Honoré, Paris", initials:"YA", color:"#b5a08f" },
  { name:"Pierre AREBE",      role:"Kinésithérapeute", lieu:"Clinique Saint-Honoré, Paris", initials:"PA", color:"#a08fb5" },
];

const notifications: Notification[] = [
  { type:"confirmed",  title:"Rendez-vous confirmé",    desc:"Votre rendez-vous avec Cristine ALBERT a été confirmé.", time:"Il y a 1h", hasAction:true, read:false },
  { type:"pending",    title:"En attente de validation",desc:"Votre demande de modification est en attente de validation par le praticien.", time:"Il y a 2h", read:false },
  { type:"cancelled",  title:"Rendez-vous annulé",      desc:"Votre rendez-vous du 12 octobre à 10h00 a été annulé.", time:"Il y a 4h", read:true },
  { type:"rescheduled",title:"Rendez-vous reprogrammé", desc:"Votre rendez-vous a été reprogrammé au 13 octobre à 09h00.", time:"Il y a 4h", read:true },
  { type:"confirmed",  title:"Rendez-vous confirmé",    desc:"Votre rendez-vous avec Emilie Acquacalda a été confirmé.", time:"Il y a 1j", hasAction:true, read:true },
];

const bilanData = {
  date: "15 sep. 2025",
  rows: [
    { indicateur:"Tension artérielle", resultat:"120/80 mmHg", statut:"Normal",            color:"#38a169" },
    { indicateur:"Glycémie à jeun",    resultat:"5.2 mmol/L",  statut:"Normal",            color:"#38a169" },
    { indicateur:"Cholestérol total",  resultat:"6.1 mmol/L",  statut:"Légèrement élevé",  color:"#d69e2e" },
  ]
};

const bilans: Bilan[] = [
  { date:"05/01/2026", type:"Bilan initial",   motif:"Lombalgie",                  praticien:"Dr. Emilie Acquacalda" },
  { date:"22/12/2025", type:"Bilan de suivi",  motif:"Rééducation post-opératoire",praticien:"Dr. Emilie Acquacalda" },
  { date:"10/12/2025", type:"Bilan de suivi",  motif:"Entorse cheville",           praticien:"Dr. Ariel Aflalo"      },
  { date:"01/12/2025", type:"Bilan initial",   motif:"Entorse cheville",           praticien:"Dr. Emilie Acquacalda" },
  { date:"20/11/2025", type:"Bilan de suivi",  motif:"Douleur cervicale",          praticien:"Dr. Ariel Aflalo"      },
  { date:"08/11/2025", type:"Bilan initial",   motif:"Douleur cervicale",          praticien:"Dr. Ariel Aflalo"      },
  { date:"28/10/2025", type:"Bilan de suivi",  motif:"Rééducation épaule",         praticien:"Dr. Yacin Allam"       },
  { date:"15/10/2025", type:"Bilan de suivi",  motif:"Rééducation épaule",         praticien:"Dr. Yacin Allam"       },
  { date:"30/09/2025", type:"Bilan initial",   motif:"Sciatique",                  praticien:"Dr. Ariel Aflalo"      },
  { date:"18/09/2025", type:"Bilan de suivi",  motif:"Sciatique",                  praticien:"Dr. Ariel Aflalo"      },
  { date:"02/09/2025", type:"Bilan initial",   motif:"Posture / dos",              praticien:"Dr. Emilie Acquacalda" },
  { date:"20/08/2025", type:"Bilan de suivi",  motif:"Rééducation genou",          praticien:"Dr. Emilie Acquacalda" },
  { date:"05/08/2025", type:"Bilan de suivi",  motif:"Tendinite",                  praticien:"Dr. Yacin Allam"       },
  { date:"22/07/2025", type:"Bilan initial",   motif:"Rééducation genou",          praticien:"Dr. Yacin Allam"       },
];

const docFiles: DocFile[] = [
  { date:"05/01/2026", nom:"Bilan_initial_oct2025.pdf",        type:"Bilan",        praticien:"Dr. Emilie Acquacalda" },
  { date:"22/12/2025", nom:"Programme_exercices_lombaires.pdf",type:"Programme",    praticien:"Dr. Emilie Acquacalda" },
  { date:"10/12/2025", nom:"Compte_rendu_seance_01.pdf",       type:"Compte rendu", praticien:"Dr. Ariel Aflalo"      },
  { date:"01/12/2025", nom:"Ordonnance_kinesitherapie.pdf",    type:"Ordonnance",   praticien:"Dr. Emilie Acquacalda" },
  { date:"20/11/2025", nom:"Bilan_suivi_nov2025.pdf",          type:"Bilan",        praticien:"Dr. Ariel Aflalo"      },
  { date:"08/11/2025", nom:"Programme_renforcement_v2.pdf",    type:"Programme",    praticien:"Dr. Ariel Aflalo"      },
  { date:"28/10/2025", nom:"Compte_rendu_seance_05.pdf",       type:"Compte rendu", praticien:"Dr. Yacin Allam"       },
  { date:"15/10/2025", nom:"Bilan_postural.pdf",               type:"Bilan",        praticien:"Dr. Yacin Allam"       },
  { date:"30/09/2025", nom:"Programme_etirements.pdf",         type:"Programme",    praticien:"Dr. Ariel Aflalo"      },
  { date:"18/09/2025", nom:"Bilan Compte_rendu_seance_02.pdfde s...", type:"Compte rendu", praticien:"Dr. Ariel Aflalo" },
  { date:"02/09/2025", nom:"Bilan iOrdonnance_imagerie.pdfnitial",    type:"Ordonnance",   praticien:"Dr. Emilie Acquacalda" },
  { date:"20/08/2025", nom:"Bilan_fin_traitement.pdf",         type:"Bilan",        praticien:"Dr. Emilie Acquacalda" },
  { date:"05/08/2025", nom:"Attestation_suivi_kine.pdf",       type:"Attestation",  praticien:"Dr. Yacin Allam"       },
  { date:"22/07/2025", nom:"Programme_maintien_domicile.pdf",  type:"Programme",    praticien:"Dr. Yacin Allam"       },
];

// Group RDVs by month/year label
function groupRdvByMonth(list: RDV[]): { label: string; items: RDV[] }[] {
  const groups: { label: string; items: RDV[] }[] = [];
  const seen: Record<string, number> = {};
  list.forEach(r => {
    const label = r.month && r.year ? `${r.month} ${r.year}` : "";
    if (label === "") return;
    if (seen[label] === undefined) { seen[label] = groups.length; groups.push({ label, items: [] }); }
    groups[seen[label]].items.push(r);
  });
  return groups;
}

// ─── LOGO ────────────────────────────────────────────────────────────────────
function KineeLogo() {
  return (
    <svg width="180" height="75" viewBox="0 0 180 75" fill="none">
      <circle cx="14" cy="12" r="10"  fill="#4a6b8a"/>
      <circle cx="8"  cy="32" r="7"   fill="#4a6b8a"/>
      <circle cx="5"  cy="48" r="5"   fill="#4a6b8a"/>
      <circle cx="3"  cy="60" r="3.5" fill="#4a6b8a"/>
      <text x="28" y="48" fontFamily="Georgia,serif" fontSize="40" fontWeight="700" letterSpacing="-1" fill="#4a6b8a">kinee</text>
      <text x="29" y="64" fontFamily="Arial,sans-serif" fontSize="9" letterSpacing="0.4" fill="#4a6b8a">centres de kinésithérapie</text>
    </svg>
  );
}

// ─── AVATAR ──────────────────────────────────────────────────────────────────
function Avatar({ initials, color, size = 36 }: { initials: string; color: string; size?: number }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background:color, color:"white",
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size * 0.35, fontWeight:700, flexShrink:0,
    }}>{initials}</div>
  );
}

// ─── PRATICIEN PHOTO ─────────────────────────────────────────────────────────
function PraticienDetailPhoto({ size = 72 }: { size?: number }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background:"linear-gradient(145deg,#e8d5c8,#c8b8d0)",
      display:"flex", alignItems:"flex-end", justifyContent:"center",
      overflow:"hidden", flexShrink:0, border:"3px solid #f0eaf5",
    }}>
      <svg width={size*0.72} height={size*0.8} viewBox="0 0 52 58" fill="none">
        <ellipse cx="26" cy="18" rx="11" ry="12" fill="rgba(200,170,155,0.9)"/>
        <ellipse cx="26" cy="55" rx="22" ry="18" fill="rgba(210,185,200,0.85)"/>
      </svg>
    </div>
  );
}

// Male photo for settings
function MalePhoto({ size = 96 }: { size?: number }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background:"linear-gradient(145deg,#d0c4b8,#b8c8d8)",
      display:"flex", alignItems:"flex-end", justifyContent:"center",
      overflow:"hidden", flexShrink:0, border:"3px solid #e8ecf0",
      position:"relative",
    }}>
      <svg width={size*0.78} height={size*0.82} viewBox="0 0 60 64" fill="none">
        <ellipse cx="30" cy="20" rx="13" ry="14" fill="rgba(180,155,135,0.95)"/>
        <ellipse cx="30" cy="70" rx="26" ry="22" fill="rgba(160,140,130,0.9)"/>
      </svg>
    </div>
  );
}

// ─── NOTIFICATION ICON ───────────────────────────────────────────────────────
function NotifIcon({ type }: { type: string }) {
  const icons: Record<string, ReactNode> = {
    confirmed:   <Avatar initials="CA" color="#7a9bbf" size={32}/>,
    pending:     <div style={{width:32,height:32,borderRadius:"50%",background:"#fef3c7",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d69e2e" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>,
    cancelled:   <div style={{width:32,height:32,borderRadius:"50%",background:"#fee2e2",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></div>,
    rescheduled: <div style={{width:32,height:32,borderRadius:"50%",background:"#e0f2fe",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg></div>,
  };
  return <>{icons[type] ?? null}</>;
}

// ─── NOTIFICATION DROPDOWN ───────────────────────────────────────────────────
function NotifDropdown({ onClose, onViewAll }: { onClose: () => void; onViewAll: () => void }) {
  return (
    <div style={{
      position:"absolute", top:48, right:0,
      width:340, background:"white",
      borderRadius:14, boxShadow:"0 8px 32px rgba(0,0,0,0.15)",
      zIndex:200, overflow:"hidden",
      border:"1px solid #e2e8f0",
    }}>
      <div style={{padding:"14px 16px 10px", display:"flex", justifyContent:"space-between", alignItems:"center", borderBottom:"1px solid #f0f0f0"}}>
        <span style={{fontSize:14, fontWeight:700, color:"#1a202c"}}>Notifications</span>
        <button style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#4a6b8a",fontWeight:500}}>Marquer comme tout lu</button>
      </div>
      <div style={{maxHeight:320, overflowY:"auto"}}>
        {notifications.slice(0,5).map((n,i) => (
          <div key={i} style={{
            padding:"12px 16px", display:"flex", gap:10, alignItems:"flex-start",
            borderBottom:"1px solid #f8f8f8",
            background: !n.read ? "#f8fafc" : "white",
          }}>
            <NotifIcon type={n.type}/>
            <div style={{flex:1, minWidth:0}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
                <span style={{fontSize:12, fontWeight:600, color:"#1a202c"}}>{n.title}</span>
                {!n.read && <div style={{width:7,height:7,borderRadius:"50%",background:"#e53e3e",flexShrink:0,marginTop:3}}/>}
              </div>
              <p style={{fontSize:11, color:"#718096", margin:"3px 0 4px", lineHeight:1.4}}>{n.desc}</p>
              <span style={{fontSize:10, color:"#a0aec0"}}>{n.time}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{padding:"10px 16px", textAlign:"center", borderTop:"1px solid #f0f0f0"}}>
        <button onClick={onViewAll} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#4a6b8a",fontWeight:500,textDecoration:"underline"}}>
          Voir toutes les notifications
        </button>
      </div>
    </div>
  );
}

// ─── PRE-BILAN MODAL ─────────────────────────────────────────────────────────
function PreBilanModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [selectedLocs, setSelectedLocs] = useState<string[]>([]);
  const [selectedSigns, setSelectedSigns] = useState<string[]>([]);
  const [douleurType, setDouleurType] = useState("");
  const [freq, setFreq] = useState("");
  const [motif, setMotif] = useState("");

  const locations = ["Cervicales","Épaule","Coude","Poignet","Dos","Lombaires","Hanche","Genou","Cheville","Pied","Périnée","Thorax"];
  const signs = ["Raideur","Perte de force","Trouble de l'équilibre","Gêne fonctionnelle","Instabilité"];

  const toggle = (arr: string[], val: string, setter: (a: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const Checkbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
    <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontSize:12,color:"#4a5568"}}>
      <div onClick={onChange} style={{
        width:14,height:14,borderRadius:3,border:"1.5px solid #cbd5e0",
        background:checked?"#1e3a5f":"white",flexShrink:0,
        display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
      }}>
        {checked && <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
      </div>
      {label}
    </label>
  );

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:500,maxWidth:"95vw",boxShadow:"0 8px 40px rgba(0,0,0,0.18)",position:"relative"}} onClick={e=>e.stopPropagation()}>
        {step === 0 && (
          <div style={{padding:36,textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
            <button onClick={onClose} style={{position:"absolute",top:16,right:20,background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
            <h2 style={{fontSize:17,fontWeight:700,color:"#1a202c",margin:0}}>Nouvelle étape avant votre rendez-vous !</h2>
            <p style={{fontSize:13,color:"#4a5568",lineHeight:1.7,margin:0}}>
              Pour aider votre praticien à préparer votre consultation, merci de<br/>
              <strong>remplir le formulaire d'un pré-bilan soumis</strong>.<br/>
              Cela ne prendra que quelques minutes.
            </p>
            <p style={{fontSize:11,color:"#718096",margin:0}}>ⓘ Votre formulaire sera envoyé directement à votre praticien et un PDF sera généré pour son suivi.</p>
            <button onClick={()=>setStep(1)} style={{width:"100%",padding:"13px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:14,fontWeight:600,marginTop:8}}>
              Remplir mon formulaire
            </button>
          </div>
        )}
        {step === 1 && (
          <div style={{padding:"24px 28px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h2 style={{fontSize:15,fontWeight:700,color:"#1a202c",margin:0}}>Remplir mon formulaire</h2>
              <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:16,color:"#718096"}}>✕</button>
            </div>
            <div style={{border:"1px solid #e2e8f0",borderRadius:12,padding:"16px",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <span style={{fontSize:13,fontWeight:600,color:"#1a202c"}}>Localisation principale :</span>
                <button style={{width:24,height:24,borderRadius:"50%",background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
                {locations.map(l => <Checkbox key={l} label={l} checked={selectedLocs.includes(l)} onChange={()=>toggle(selectedLocs,l,setSelectedLocs)}/>)}
              </div>
            </div>
            <div style={{border:"1px solid #e2e8f0",borderRadius:12,padding:"16px",marginBottom:14}}>
              <span style={{fontSize:13,fontWeight:600,color:"#1a202c",display:"block",marginBottom:12}}>Évaluation de la douleur :</span>
              <div style={{display:"flex",gap:32}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:"#718096",marginBottom:8}}>Type de douleur</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
                    {["Mécanique","Inflammatoire","Neuropathique","Irradiée"].map(t => (
                      <Checkbox key={t} label={t} checked={douleurType===t} onChange={()=>setDouleurType(t)}/>
                    ))}
                  </div>
                  <div style={{fontSize:12,color:"#718096",marginBottom:8}}>Fréquence</div>
                  <div style={{display:"flex",gap:8}}>
                    {["Continue","Par poussées","Positionnelle"].map(f => (
                      <Checkbox key={f} label={f} checked={freq===f} onChange={()=>setFreq(f)}/>
                    ))}
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,minWidth:140}}>
                  <span style={{fontSize:12,color:"#718096"}}>Saisie des scores EVA</span>
                  {["... /10 au repos","... /10 à l'effort"].map(p => (
                    <input key={p} placeholder={p} style={{padding:"7px 10px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:12,outline:"none",color:"#4a5568"}}/>
                  ))}
                </div>
              </div>
            </div>
            <div style={{border:"1px solid #e2e8f0",borderRadius:12,padding:"16px",marginBottom:20}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <span style={{fontSize:13,fontWeight:600,color:"#1a202c"}}>Signes associés :</span>
                <button style={{width:24,height:24,borderRadius:"50%",background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
                {signs.map(s => <Checkbox key={s} label={s} checked={selectedSigns.includes(s)} onChange={()=>toggle(selectedSigns,s,setSelectedSigns)}/>)}
              </div>
            </div>
            <button onClick={()=>setStep(2)} style={{width:"100%",padding:"13px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:14,fontWeight:600}}>Suivant</button>
          </div>
        )}
        {step === 2 && (
          <div style={{padding:"24px 28px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h2 style={{fontSize:15,fontWeight:700,color:"#1a202c",margin:0}}>Remplir mon formulaire</h2>
              <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:16,color:"#718096"}}>✕</button>
            </div>
            <div style={{border:"1px solid #e2e8f0",borderRadius:12,padding:"16px",marginBottom:20}}>
              <div style={{fontSize:13,fontWeight:600,color:"#1a202c",marginBottom:12}}>Décrivez votre motif de consultation</div>
              <textarea
                value={motif} onChange={e=>setMotif(e.target.value)}
                placeholder="Expliquez brièvement ce qui vous amène (ex: douleur suite à une chute, gêne progressive...)"
                style={{width:"100%",height:140,padding:"12px",border:"1.5px dashed #b0c8de",borderRadius:10,fontSize:12,color:"#4a5568",resize:"none",outline:"none",boxSizing:"border-box",background:"#f8fafc",fontFamily:"inherit",lineHeight:1.6}}
              />
            </div>
            <div style={{display:"flex",gap:12}}>
              <button onClick={()=>setStep(1)} style={{flex:1,padding:"13px",borderRadius:10,background:"white",color:"#1e3a5f",border:"1.5px solid #1e3a5f",cursor:"pointer",fontSize:14,fontWeight:600}}>Précédent</button>
              <button onClick={()=>setStep(3)} style={{flex:2,padding:"13px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:14,fontWeight:600}}>Suivant</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{padding:36,textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
            <button onClick={onClose} style={{position:"absolute",top:16,right:20,background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
            <h2 style={{fontSize:16,fontWeight:700,color:"#1a202c",margin:0}}>Pré-bilan créé</h2>
            <div style={{width:56,height:56,borderRadius:"50%",background:"#f0fff4",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38a169" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <p style={{fontSize:13,color:"#4a5568",margin:0}}>Le pré-bilan a été envoyé avec succès au praticien.</p>
            <p style={{fontSize:11,color:"#718096",margin:0}}>ⓘ Le pré-bilan a été généré sous format PDF.</p>
            <button onClick={onClose} style={{width:"100%",padding:"13px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:14,fontWeight:600,marginTop:4}}>Fermer</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── RDV MODAL ───────────────────────────────────────────────────────────────
function RdvModal({ praticien, onClose }: { praticien: Praticien; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [timeOpen, setTimeOpen] = useState(false);
  const creneaux = ["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00"];

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:580,maxWidth:"95vw",boxShadow:"0 8px 40px rgba(0,0,0,0.18)",padding:"28px 32px"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <h2 style={{fontSize:16,fontWeight:700,color:"#1a202c",margin:0}}>Prendre un rendez-vous via Doctolib</h2>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,color:"#718096",lineHeight:1}}>✕</button>
        </div>
        {step === 0 && (
          <>
            <div style={{display:"flex",gap:36,alignItems:"flex-start"}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,minWidth:130}}>
                <PraticienDetailPhoto size={88}/>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#1a202c"}}>{praticien.name}</div>
                  <div style={{fontSize:12,color:"#718096",marginBottom:10}}>{praticien.role}</div>
                </div>
                <button style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:20,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {praticien.lieu}
                </button>
              </div>
              <div style={{flex:1,display:"flex",flexDirection:"column",gap:18}}>
                <div>
                  <label style={{fontSize:12,fontWeight:500,color:"#4a5568",display:"block",marginBottom:8}}>Sélectionner une date</label>
                  <div style={{display:"flex",alignItems:"center",border:"1px solid #cbd5e0",borderRadius:10,padding:"11px 14px",background:"white",gap:10,cursor:"pointer"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a6b8a" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    <input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} style={{border:"none",outline:"none",fontSize:13,color:selectedDate?"#1a202c":"#a0aec0",flex:1,background:"transparent",cursor:"pointer"}}/>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                </div>
                <div style={{position:"relative"}}>
                  <label style={{fontSize:12,fontWeight:500,color:"#4a5568",display:"block",marginBottom:8}}>Choisir un créneau disponible</label>
                  <div onClick={()=>setTimeOpen(!timeOpen)} style={{display:"flex",alignItems:"center",border:"1px solid #cbd5e0",borderRadius:10,padding:"11px 14px",background:"white",gap:10,cursor:"pointer"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a6b8a" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    <span style={{flex:1,fontSize:13,color:selectedTime?"#1a202c":"#a0aec0"}}>{selectedTime || "Sélectionner un créneau"}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2" style={{transform:timeOpen?"rotate(180deg)":"none",transition:"transform 0.2s"}}><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                  {timeOpen && (
                    <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,background:"white",border:"1px solid #cbd5e0",borderRadius:10,zIndex:20,boxShadow:"0 4px 20px rgba(0,0,0,0.12)",overflow:"hidden",maxHeight:200,overflowY:"auto"}}>
                      {creneaux.map(t=>(
                        <div key={t} onClick={()=>{setSelectedTime(t);setTimeOpen(false);}} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",cursor:"pointer",fontSize:13,color:selectedTime===t?"#1e3a5f":"#4a5568",fontWeight:selectedTime===t?600:400,background:selectedTime===t?"#f0f4f8":"white"}}>
                          {selectedTime===t?<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>:<span style={{width:12,display:"inline-block"}}/>}
                          {t}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:5}}>
                  {["Vos données médicales sont protégées et gérées par Doctolib.","La modification sera confirmée après validation du praticien."].map((txt,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"flex-start",gap:6,fontSize:11,color:"#718096"}}>
                      <div style={{width:13,height:13,borderRadius:"50%",border:"1px solid #cbd5e0",flexShrink:0,marginTop:1,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:4,height:4,borderRadius:"50%",background:"#cbd5e0"}}/></div>
                      {txt}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:28}}>
              <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#4a5568",textDecoration:"underline",padding:0,fontWeight:500}}>Annuler</button>
              <button onClick={()=>{if(selectedDate&&selectedTime)setStep(1);}} style={{padding:"11px 36px",borderRadius:10,background:selectedDate&&selectedTime?"#1e3a5f":"#a0b8cc",color:"white",border:"none",cursor:selectedDate&&selectedTime?"pointer":"default",fontSize:13,fontWeight:600}}>Confirmer</button>
            </div>
          </>
        )}
        {step === 1 && (
          <div style={{textAlign:"center",padding:"12px 0 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:20}}>
            <div style={{width:48,height:48,borderRadius:"50%",background:"#f0fff4",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38a169" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <p style={{fontSize:13,color:"#1a202c",margin:"0 0 4px",lineHeight:1.7}}>
                Votre demande de rendez-vous a bien été envoyée.<br/>Elle sera confirmée une fois validée par le praticien.<br/>
                <strong>Nouveau créneau proposé : Jeudi 14 octobre 2025 à 13h00.</strong>
              </p>
              <p style={{fontSize:11,color:"#718096",margin:"8px 0 0",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Vous recevrez une notification dès que la modification sera approuvée.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MODAL DÉTAIL RDV ─────────────────────────────────────────────────────────
function RdvDetailModal({ rdv, status, onClose, onEdit, onCancel }: {
  rdv: RDV; status: "upcoming"|"completed"|"cancelled";
  onClose: ()=>void; onEdit?: ()=>void; onCancel?: ()=>void;
}) {
  const sc = status==="completed" ? "#38a169" : status==="cancelled" ? "#e53e3e" : "#3182ce";
  const sl = status==="completed" ? "Terminé" : status==="cancelled" ? "Annulé" : "À venir";
  const sbg = status==="completed" ? "#f0fff4" : status==="cancelled" ? "#fff5f5" : "#ebf8ff";
  const dateLabel = rdv.month && rdv.year ? `15 fév. ${rdv.year}` : `${rdv.day} ${rdv.date}`;

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:470,maxWidth:"95vw",padding:"24px 28px",boxShadow:"0 8px 40px rgba(0,0,0,0.18)"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>
          <h2 style={{fontSize:15,fontWeight:700,color:"#1a202c",margin:0}}>Voir les détails du rendez-vous</h2>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096",lineHeight:1}}>✕</button>
        </div>
        <div style={{display:"flex",gap:24,alignItems:"flex-start"}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,minWidth:130}}>
            <PraticienDetailPhoto size={72}/>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:13,fontWeight:700,color:"#1a202c"}}>{rdv.praticien}</div>
              <div style={{fontSize:11,color:"#718096",marginBottom:10}}>kinésithérapeute</div>
            </div>
            <button style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",borderRadius:20,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:10,fontWeight:600,whiteSpace:"nowrap",maxWidth:130,overflow:"hidden",textOverflow:"ellipsis"}}>
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {rdv.lieu}
            </button>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"center"}}>
              <span style={{padding:"4px 8px",borderRadius:7,background:"#f0f4f8",fontSize:10,color:"#4a6b8a",fontWeight:600}}>{rdv.start}-{rdv.end}</span>
              <span style={{padding:"4px 8px",borderRadius:7,background:"#f0f4f8",fontSize:10,color:"#4a6b8a",fontWeight:600}}>{dateLabel}</span>
            </div>
          </div>
          <div style={{flex:1,display:"flex",flexDirection:"column",gap:10}}>
            {([
              ["Email",       "emilieacuadacalda9@gmail.com"],
              ["Téléphone",   "+116 663 388 23"],
              ["Localisation","Clinique Saint-Honoré, Paris, France."],
              ["Statut",      sl],
              ["Durée",       "1h"],
            ] as [string,string][]).map(([k,v])=>(
              <div key={k} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <span style={{fontSize:11,color:"#718096",minWidth:80,flexShrink:0}}>{k} :</span>
                {k==="Statut"
                  ? <span style={{fontSize:11,fontWeight:600,color:sc,background:sbg,padding:"2px 10px",borderRadius:20}}>{v}</span>
                  : <span style={{fontSize:11,color:"#1a202c",fontWeight:500}}>{v}</span>}
              </div>
            ))}
          </div>
        </div>
        {status==="upcoming" && (
          <div style={{display:"flex",gap:10,marginTop:20}}>
            <button onClick={onEdit}   style={{flex:1,padding:"10px",borderRadius:9,background:"#f0f4f8",color:"#1e3a5f",border:"none",cursor:"pointer",fontSize:12,fontWeight:600}}>Modifier</button>
            <button onClick={onCancel} style={{flex:1,padding:"10px",borderRadius:9,background:"#fff5f5",color:"#e53e3e",border:"none",cursor:"pointer",fontSize:12,fontWeight:600}}>Annuler le RDV</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MODAL ANNULATION ─────────────────────────────────────────────────────────
function RdvCancelModal({ onClose, onConfirm }: { onClose:()=>void; onConfirm:()=>void }) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:400}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:380,padding:"32px 28px",textAlign:"center",boxShadow:"0 8px 40px rgba(0,0,0,0.18)",position:"relative"}} onClick={e=>e.stopPropagation()}>
        <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
        <div style={{width:52,height:52,borderRadius:"50%",background:"#fff5f5",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
        <h2 style={{fontSize:16,fontWeight:700,color:"#1a202c",marginBottom:10}}>Annuler le rendez-vous</h2>
        <p style={{fontSize:13,color:"#718096",marginBottom:24}}>Êtes-vous sûr(e) de vouloir annuler ce rendez-vous ?</p>
        <div style={{display:"flex",gap:12}}>
          <button onClick={onClose}   style={{flex:1,padding:"11px",borderRadius:9,background:"white",color:"#4a5568",border:"1px solid #e2e8f0",cursor:"pointer",fontSize:13}}>Annuler</button>
          <button onClick={onConfirm} style={{flex:1,padding:"11px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Confirmer</button>
        </div>
      </div>
    </div>
  );
}

// ─── MODAL MODIFICATION ───────────────────────────────────────────────────────
function RdvEditModal({ rdv, onClose }: { rdv: RDV; onClose:()=>void }) {
  const [step, setStep] = useState(0);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:400}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:440,maxWidth:"95vw",padding:"24px 28px",boxShadow:"0 8px 40px rgba(0,0,0,0.18)",position:"relative"}} onClick={e=>e.stopPropagation()}>
        {step===0 && <>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>
            <h2 style={{fontSize:15,fontWeight:700,color:"#1a202c",margin:0}}>Modifier le rendez-vous</h2>
            <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px",background:"#f8fafc",borderRadius:10,marginBottom:16}}>
            <Avatar initials="EA" color="#7a9bbf" size={44}/>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:"#1a202c"}}>{rdv.praticien}</div>
              <div style={{fontSize:11,color:"#718096"}}>Kinésithérapeute</div>
            </div>
            <div style={{marginLeft:"auto",display:"flex",gap:6}}>
              <span style={{padding:"4px 8px",borderRadius:7,background:"#f0f4f8",fontSize:10,color:"#4a6b8a"}}>{rdv.lieu}</span>
              <span style={{padding:"4px 8px",borderRadius:7,background:"#f0f4f8",fontSize:10,color:"#4a6b8a"}}>{rdv.start}</span>
            </div>
          </div>
          <div style={{display:"flex",gap:14,marginBottom:20}}>
            <div style={{flex:1}}>
              <label style={{fontSize:12,fontWeight:600,color:"#1a202c",display:"block",marginBottom:8}}>Nouvelle date :</label>
              <input type="date" value={newDate} onChange={e=>setNewDate(e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:9,fontSize:12,outline:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{flex:1}}>
              <label style={{fontSize:12,fontWeight:600,color:"#1a202c",display:"block",marginBottom:8}}>Nouvelle heure :</label>
              <select value={newTime} onChange={e=>setNewTime(e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #e2e8f0",borderRadius:9,fontSize:12,outline:"none",background:"white",boxSizing:"border-box"}}>
                <option value="">-- Choisir --</option>
                {["08:00","09:00","10:00","11:00","14:00","15:00","16:00"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div style={{display:"flex",gap:12}}>
            <button onClick={onClose} style={{flex:1,padding:"11px",borderRadius:9,background:"white",color:"#4a5568",border:"1px solid #e2e8f0",cursor:"pointer",fontSize:13}}>Annuler</button>
            <button onClick={()=>setStep(newDate&&newTime?1:2)} style={{flex:2,padding:"11px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Confirmer</button>
          </div>
        </>}
        {step===1 && (
          <div style={{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:16,padding:"8px 0"}}>
            <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
            <div style={{width:52,height:52,borderRadius:"50%",background:"#f0fff4",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38a169" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <p style={{fontSize:13,fontWeight:600,color:"#1a202c",margin:0}}>Votre modification a bien été envoyée au praticien.</p>
            <p style={{fontSize:12,color:"#718096",margin:0,lineHeight:1.6}}>Elle sera confirmée une fois validée.<br/>Vous serez notifié le {newDate} à {newTime}.</p>
            <button onClick={onClose} style={{width:"100%",padding:"12px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Fermer</button>
          </div>
        )}
        {step===2 && (
          <div style={{textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:16,padding:"8px 0"}}>
            <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096"}}>✕</button>
            <div style={{width:52,height:52,borderRadius:"50%",background:"#fff5f5",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </div>
            <p style={{fontSize:13,fontWeight:600,color:"#1a202c",margin:0}}>La demande n'a pas pu être envoyée.</p>
            <p style={{fontSize:12,color:"#718096",margin:0}}>Veuillez sélectionner une date et une heure.</p>
            <button onClick={()=>setStep(0)} style={{width:"100%",padding:"12px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Réessayer</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MODAL BILAN DÉTAIL ───────────────────────────────────────────────────────
function BilanDetailModal({ bilan, onClose }: { bilan: Bilan; onClose: () => void }) {
  const [tab, setTab] = useState<"infos"|"dossier">("infos");
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:520,maxWidth:"95vw",boxShadow:"0 8px 40px rgba(0,0,0,0.18)"}} onClick={e=>e.stopPropagation()}>
        {/* Header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px 0"}}>
          <h2 style={{fontSize:15,fontWeight:700,color:"#1a202c",margin:0}}>Voir les détails du bilan</h2>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#718096",lineHeight:1}}>✕</button>
        </div>
        {/* Tabs */}
        <div style={{display:"flex",padding:"0 24px",marginTop:16,borderBottom:"1px solid #e8ecf0",gap:0}}>
          {(["Infos","Dossier bilan"] as const).map(t=>{
            const isActive = (t==="Infos"&&tab==="infos")||(t==="Dossier bilan"&&tab==="dossier");
            return (
              <button key={t} onClick={()=>setTab(t==="Infos"?"infos":"dossier")} style={{
                padding:"10px 20px",border:"none",background:"none",cursor:"pointer",
                fontSize:13,fontWeight:isActive?600:400,
                color:isActive?"#1a202c":"#718096",
                borderBottom:isActive?"2px solid #1e3a5f":"2px solid transparent",
                marginBottom:-1,
              }}>{t}</button>
            );
          })}
        </div>
        {/* Content */}
        <div style={{padding:"24px"}}>
          {tab==="infos" && (
            <div style={{display:"flex",gap:28,alignItems:"flex-start"}}>
              {/* Praticien */}
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,minWidth:120}}>
                <PraticienDetailPhoto size={72}/>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:12,fontWeight:700,color:"#1a202c"}}>Emilie ACQUACALDA</div>
                  <div style={{fontSize:11,color:"#718096",marginBottom:8}}>kinésithérapeute</div>
                </div>
                <button style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",borderRadius:20,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:10,fontWeight:600,whiteSpace:"nowrap"}}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Clinique Saint-Honoré, Paris
                </button>
              </div>
              {/* Infos */}
              <div style={{flex:1,display:"flex",flexDirection:"column",gap:10}}>
                {([
                  ["Patient",              "Johnas Maron"],
                  ["Date du bilan",        "12 octobre 2025"],
                  ["Type de bilan",        bilan.type],
                  ["Motif de consultation",bilan.motif==="Lombalgie"?"Lombalgies chroniques":bilan.motif],
                  ["Rendez-vous associé",  "10 octobre 2025 à 16:30"],
                ] as [string,string][]).map(([k,v])=>(
                  <div key={k} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                    <span style={{fontSize:11,color:"#718096",minWidth:120,flexShrink:0}}>{k} :</span>
                    <span style={{fontSize:11,color:"#1a202c",fontWeight:500}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab==="dossier" && (
            <div>
              <div style={{fontSize:13,fontWeight:600,color:"#1a202c",marginBottom:14}}>Pièces jointes :</div>
              <div style={{border:"1.5px dashed #c8d8e8",borderRadius:12,padding:"20px",background:"#f8fafc"}}>
                <div style={{display:"inline-flex",alignItems:"center",gap:12,padding:"12px 16px",background:"white",borderRadius:10,border:"1px solid #e2e8f0",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
                  <div style={{width:36,height:36,background:"#fff0f0",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  </div>
                  <div>
                    <div style={{fontSize:12,fontWeight:600,color:"#1a202c"}}>Bilan_Kinee_1212.pdf</div>
                    <div style={{fontSize:10,color:"#a0aec0"}}>12-08-2025</div>
                  </div>
                  <button style={{background:"none",border:"none",cursor:"pointer",color:"#4a6b8a",padding:4}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MODAL PDF VIEWER (Diagnostic kinésithérapique) ───────────────────────────
function PdfViewerModal({ onClose, title = "Diagnostic kinésithérapique" }: { onClose: () => void; title?: string }) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:300}} onClick={onClose}>
      <div style={{background:"white",borderRadius:16,width:660,maxWidth:"96vw",maxHeight:"90vh",overflow:"hidden",boxShadow:"0 8px 40px rgba(0,0,0,0.3)",display:"flex",flexDirection:"column"}} onClick={e=>e.stopPropagation()}>
        {/* PDF top bar */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 20px",borderBottom:"1px solid #e8ecf0",background:"#f8fafc"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a6b8a" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span style={{fontSize:13,fontWeight:600,color:"#1a202c"}}>{title}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <button style={{width:28,height:28,borderRadius:6,background:"#e8ecf0",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a5568",fontSize:14,fontWeight:600}}>−</button>
            <button style={{width:28,height:28,borderRadius:6,background:"#e8ecf0",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a5568",fontSize:14,fontWeight:600}}>+</button>
            <button onClick={onClose} style={{width:28,height:28,borderRadius:6,background:"#e8ecf0",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a5568",fontSize:14,fontWeight:700}}>✕</button>
          </div>
        </div>
        {/* PDF Content */}
        <div style={{overflowY:"auto",flex:1,padding:"24px 32px",background:"white"}}>
          {/* Kinee header */}
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:18}}>
            <svg width="60" height="28" viewBox="0 0 180 75" fill="none">
              <circle cx="14" cy="12" r="10" fill="#4a6b8a"/>
              <circle cx="8" cy="32" r="7" fill="#4a6b8a"/>
              <circle cx="5" cy="48" r="5" fill="#4a6b8a"/>
              <circle cx="3" cy="60" r="3.5" fill="#4a6b8a"/>
              <text x="28" y="48" fontFamily="Georgia,serif" fontSize="40" fontWeight="700" fill="#4a6b8a">kinee</text>
            </svg>
          </div>
          <h2 style={{textAlign:"center",fontSize:16,fontWeight:700,color:"#1a202c",margin:"0 0 16px"}}>Diagnostic kinésithérapique</h2>
          <div style={{display:"flex",gap:40,fontSize:12,color:"#4a5568",marginBottom:20}}>
            <div><span style={{color:"#718096"}}>Nom du cabinet :</span> Centre Acor</div>
            <div><span style={{color:"#718096"}}>Nom du praticien :</span> Dr. Matrin Dubois</div>
          </div>
          <div style={{display:"flex",gap:40,fontSize:12,color:"#4a5568",marginBottom:24}}>
            <div><span style={{color:"#718096"}}>Date :</span> 05/01/2026</div>
            <div><span style={{color:"#718096"}}>Nom du patient :</span> Johnas Maron</div>
          </div>
          {/* Body schema + Etoile de Maigne */}
          <div style={{border:"1px solid #e8ecf0",borderRadius:12,padding:"20px",marginBottom:20,display:"flex",gap:20}}>
            <div style={{flex:1}}>
              <div style={{fontSize:12,fontWeight:600,color:"#4a5568",marginBottom:12}}>Schéma corporel</div>
              <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                {/* Front body */}
                <svg width="72" height="140" viewBox="0 0 72 140">
                  <ellipse cx="36" cy="12" rx="10" ry="11" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="22" y="25" width="28" height="38" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="22" y="35" width="28" height="18" rx="2" fill="rgba(220,80,60,0.6)"/>
                  <rect x="8" y="26" width="12" height="32" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="52" y="26" width="12" height="32" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="24" y="64" width="10" height="46" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="38" y="64" width="10" height="46" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="24" y="100" width="10" height="12" rx="2" fill="rgba(220,80,60,0.4)"/>
                </svg>
                {/* Back body */}
                <svg width="72" height="140" viewBox="0 0 72 140">
                  <ellipse cx="36" cy="12" rx="10" ry="11" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="22" y="25" width="28" height="38" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="22" y="55" width="28" height="14" rx="2" fill="rgba(220,80,60,0.7)"/>
                  <rect x="8" y="26" width="12" height="32" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="52" y="26" width="12" height="32" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="24" y="64" width="10" height="46" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="38" y="64" width="10" height="46" rx="4" fill="#e8ecf0" stroke="#c8d0d8" strokeWidth="1"/>
                  <rect x="38" y="100" width="10" height="12" rx="2" fill="rgba(220,80,60,0.5)"/>
                </svg>
              </div>
              <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
                {[["#f5e642","Légère (1-3)"],["#e8963c","Modérée (4-6)"],["#dc503c","Sévère (7-10)"]].map(([c,l])=>(
                  <div key={l} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,color:"#4a5568"}}>
                    <div style={{width:10,height:10,borderRadius:2,background:c}}/>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:12,fontWeight:600,color:"#4a5568",marginBottom:12}}>Étoile de Maigne</div>
              <svg width="180" height="160" viewBox="0 0 180 160">
                <line x1="90" y1="10" x2="90" y2="150" stroke="#c8d0d8" strokeWidth="1.5"/>
                <line x1="10" y1="80" x2="170" y2="80" stroke="#c8d0d8" strokeWidth="1.5"/>
                <line x1="30" y1="20" x2="150" y2="140" stroke="#c8d0d8" strokeWidth="1.5"/>
                <line x1="150" y1="20" x2="30" y2="140" stroke="#c8d0d8" strokeWidth="1.5"/>
                <polygon points="90,18 105,55 90,80 75,55" fill="rgba(74,107,138,0.3)" stroke="#4a6b8a" strokeWidth="1.5"/>
                <polygon points="90,80 125,90 162,80 125,70" fill="rgba(74,107,138,0.3)" stroke="#4a6b8a" strokeWidth="1.5"/>
                <polygon points="90,80 75,105 90,142 105,105" fill="rgba(74,107,138,0.2)" stroke="#4a6b8a" strokeWidth="1.5"/>
                <polygon points="90,80 55,70 18,80 55,90" fill="rgba(74,107,138,0.15)" stroke="#4a6b8a" strokeWidth="1.5"/>
                <text x="86" y="8" fontSize="9" fill="#4a5568" textAnchor="middle">F</text>
                <text x="168" y="83" fontSize="9" fill="#4a5568">RD</text>
                <text x="6" y="83" fontSize="9" fill="#4a5568">RG</text>
                <text x="86" y="158" fontSize="9" fill="#4a5568" textAnchor="middle">E</text>
                <text x="148" y="20" fontSize="9" fill="#4a5568">LFD</text>
                <text x="16" y="20" fontSize="9" fill="#4a5568">LFG</text>
              </svg>
            </div>
          </div>
          {/* Synthèse clinique */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,color:"#1a202c",marginBottom:8}}>Synthèse Clinique</div>
            <p style={{fontSize:12,color:"#4a5568",lineHeight:1.7,margin:"0 0 8px"}}>Patient présentant une lombalgie aiguë d'origine mécanique, caractérisée par une douleur sévère (EVA 08/10) avec irradiation fessière droite.</p>
            <p style={{fontSize:12,color:"#4a5568",lineHeight:1.7,margin:"0 0 8px"}}>L'examen clinique met en évidence une raideur lombaire marquée et une gêne fonctionnelle importante lors des activités quotidiennes (habillage, position assise prolongée).</p>
            <p style={{fontSize:12,color:"#4a5568",lineHeight:1.7,margin:0}}>Le sommeil est perturbé par la symptomatologie. À corréler avec les tests articulaires et musculaires du bilan spécifique.</p>
          </div>
          {/* Anamnèse */}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,color:"#1a202c",marginBottom:8}}>Anamnèse &amp; Douleur</div>
            <p style={{fontSize:12,color:"#4a5568",lineHeight:1.7,margin:"0 0 8px"}}>Douleur vive au bas du dos depuis 4 jours après avoir porté un carton lourd. Je me sens 'bloqué' et la douleur descend parfois dans la fesse droite. Très difficile de mettre mes chaussettes ou de rester assis longtemps. Sommeil perturbé.</p>
            <div style={{display:"flex",gap:24,fontSize:12}}>
              <div><span style={{color:"#718096"}}>Localisation principale :</span> <span style={{color:"#1a202c",fontWeight:500}}>Lombaires, Hanche</span></div>
            </div>
          </div>
        </div>
        {/* Bottom bar */}
        <div style={{padding:"12px 20px",borderTop:"1px solid #e8ecf0",display:"flex",justifyContent:"flex-end",background:"#f8fafc"}}>
          <button style={{display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>
            Télécharger
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ activePage, onNavigate }: { activePage: Page; onNavigate: (p: Page) => void }) {
  const items: { id: Page; label: string; icon: ReactNode }[] = [
    { id:"accueil",    label:"Accueil",    icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
    { id:"rendezVous", label:"Rendez-vous",icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
    { id:"bilans",     label:"Bilans",     icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
    { id:"documents",  label:"Documents",  icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg> },
    { id:"parametres", label:"Paramètres", icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg> },
  ];
  return (
    <div style={{width:220,background:"white",borderRight:"1px solid #e8ecf0",display:"flex",flexDirection:"column",padding:"20px 12px",position:"fixed",top:0,left:0,bottom:0,zIndex:40}}>
      <div style={{marginBottom:16,paddingLeft:4,minHeight:80}}><KineeLogo/></div>
      <nav style={{flex:1,display:"flex",flexDirection:"column",gap:4}}>
        {items.map(item=>(
          <button key={item.id} onClick={()=>onNavigate(item.id)} style={{
            display:"flex",alignItems:"center",gap:10,
            padding:"10px 12px",borderRadius:10,border:"none",cursor:"pointer",
            background:activePage===item.id?"#1e3a5f":"transparent",
            color:activePage===item.id?"white":"#4a5568",
            fontSize:13,fontWeight:activePage===item.id?600:400,
            textAlign:"left",transition:"all 0.15s",
          }}>{item.icon}{item.label}</button>
        ))}
      </nav>
      <button style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:10,border:"none",cursor:"pointer",background:"transparent",color:"#718096",fontSize:13}}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Se déconnecter
      </button>
    </div>
  );
}

// ─── TOPBAR ───────────────────────────────────────────────────────────────────
function Topbar({ title, subtitle, showNotifDot, onNotifClick, showNotifDropdown, onCloseNotif, onViewAllNotif }: {
  title: string; subtitle: string; showNotifDot: boolean;
  onNotifClick: (e?: React.MouseEvent) => void; showNotifDropdown: boolean;
  onCloseNotif: () => void; onViewAllNotif: () => void;
}) {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
      <div>
        <h1 style={{fontSize:20,fontWeight:700,color:"#1a202c",margin:0}}>{title}</h1>
        <p style={{fontSize:12,color:"#718096",margin:"2px 0 0"}}>{subtitle}</p>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <div style={{display:"flex",alignItems:"center",gap:8,border:"1px solid #e2e8f0",borderRadius:10,padding:"8px 14px",background:"white",minWidth:220}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a0aec0" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input placeholder="Nom du kiné, spécialité ou centre..." style={{border:"none",outline:"none",fontSize:12,color:"#4a5568",flex:1,background:"transparent"}}/>
        </div>
        <div style={{position:"relative"}}>
          <button onClick={onNotifClick} style={{width:38,height:38,borderRadius:10,background:"white",border:"1px solid #e2e8f0",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a5568",position:"relative"}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
            {showNotifDot && <div style={{position:"absolute",top:6,right:6,width:8,height:8,borderRadius:"50%",background:"#e53e3e",border:"2px solid white"}}/>}
          </button>
          {showNotifDropdown && <NotifDropdown onClose={onCloseNotif} onViewAll={onViewAllNotif}/>}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:"#c8a88c",display:"flex",alignItems:"flex-end",justifyContent:"center",overflow:"hidden",border:"2px solid #e8ddd5",flexShrink:0}}>
            <svg width="26" height="26" viewBox="0 0 52 58" fill="none"><ellipse cx="26" cy="18" rx="11" ry="12" fill="rgba(200,160,130,0.9)"/><ellipse cx="26" cy="55" rx="22" ry="18" fill="rgba(195,155,125,0.9)"/></svg>
          </div>
          <div>
            <div style={{fontSize:13,fontWeight:600,color:"#1a202c"}}>Nom Complet</div>
            <div style={{fontSize:11,color:"#718096"}}>Patient</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE ACCUEIL ─────────────────────────────────────────────────────────────
function PageAccueil({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <>
      <div style={{borderRadius:16,marginBottom:24,padding:"28px 32px",background:"linear-gradient(135deg, #2d5f87 0%, #1e3a5f 60%, #3a6080 100%)",display:"flex",justifyContent:"space-between",alignItems:"center",overflow:"hidden",position:"relative",minHeight:120}}>
        <div style={{zIndex:1}}>
          <div style={{fontSize:36,fontWeight:800,color:"white",letterSpacing:"-1px",marginBottom:6,fontFamily:"Georgia,serif"}}>kinee</div>
          <div style={{fontSize:16,fontWeight:600,color:"rgba(255,255,255,0.9)",marginBottom:6}}>Par les kinés, pour les patients.</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",maxWidth:340,lineHeight:1.6}}>Centres de kinésithérapie avec des kinésithérapeutes (MKDE) et enseignants en activité physique adaptée (EAPA), inspirés par vous pour des soins qui vous ressemblent.</div>
        </div>
        <div style={{position:"absolute",right:0,top:0,bottom:0,width:"35%",background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.08))",borderRadius:"0 16px 16px 0"}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:16}}>
        <div style={{background:"white",borderRadius:14,padding:"20px 22px",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:14,fontWeight:700,color:"#1a202c",marginBottom:16}}>Documents Récents</div>
          <div style={{display:"flex",flexDirection:"column",gap:2}}>
            {documents.map((d,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 8px",borderRadius:8,cursor:"pointer"}}
                onMouseEnter={e=>(e.currentTarget.style.background="#f8fafc")}
                onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontSize:16}}>{d.icon}</span>
                  <span style={{fontSize:12,color:"#2d3748",fontWeight:500}}>{d.name}</span>
                </div>
                <span style={{fontSize:11,color:"#a0aec0",flexShrink:0}}>{d.date}</span>
              </div>
            ))}
          </div>
          <button style={{width:"100%",marginTop:16,padding:"11px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Gérer dans Doctolib</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{background:"white",borderRadius:14,padding:"18px 20px",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <span style={{fontSize:14,fontWeight:700,color:"#1a202c"}}>Dernier Bilan</span>
              <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#718096"}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                {bilanData.date}
              </div>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr style={{borderBottom:"1px solid #f0f0f0"}}>
                  {["Indicateur","Résultat","Statut"].map(h=><th key={h} style={{textAlign:"left",fontSize:10,color:"#a0aec0",fontWeight:600,paddingBottom:8}}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {bilanData.rows.map((r,i)=>(
                  <tr key={i} style={{borderBottom:"1px solid #f8f8f8"}}>
                    <td style={{fontSize:11,color:"#4a5568",padding:"7px 0"}}>{r.indicateur}</td>
                    <td style={{fontSize:11,color:"#4a5568",padding:"7px 0"}}>{r.resultat}</td>
                    <td style={{padding:"7px 0"}}>
                      <span style={{fontSize:10,color:r.color,fontWeight:600,display:"flex",alignItems:"center",gap:3}}>
                        <div style={{width:6,height:6,borderRadius:"50%",background:r.color}}/>{r.statut}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{display:"flex",gap:10,marginTop:14}}>
              <button style={{width:36,height:36,borderRadius:8,background:"#f0f4f8",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a6b8a"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </button>
              <button style={{flex:1,padding:"9px",borderRadius:8,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:12,fontWeight:600}}>Gérer dans Doctolib</button>
            </div>
          </div>
          <div style={{background:"white",borderRadius:14,padding:"18px 20px",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{fontSize:14,fontWeight:700,color:"#1a202c",marginBottom:14}}>Prochain RDV</div>
            <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px",background:"#f0f4f8",borderRadius:10,marginBottom:12}}>
              <Avatar initials="CA" color="#7a9bbf" size={40}/>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700,color:"#1a202c"}}>Christine ALBERT</div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:4}}>
                <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#1e3a5f",fontWeight:500,background:"#dce8f0",borderRadius:6,padding:"3px 8px"}}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  09:00 – 10:00
                </div>
                <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#1e3a5f",fontWeight:500,background:"#dce8f0",borderRadius:6,padding:"3px 8px"}}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  15 sep. 2026
                </div>
              </div>
            </div>
            <button style={{width:"100%",padding:"11px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600}}>Gérer dans Doctolib</button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── PRATICIEN PHOTO CARD ─────────────────────────────────────────────────────
function PratPhoto({ size = 80, seed = 0 }: { size?: number; seed?: number }) {
  const bgs = [
    "linear-gradient(150deg,#e8d5c4,#c4b8d4)",
    "linear-gradient(150deg,#c8d8e4,#b4c8d8)",
    "linear-gradient(150deg,#d4e4d4,#b8ccc4)",
    "linear-gradient(150deg,#e4d8d4,#d4c4bc)",
  ];
  return (
    <div style={{width:size,height:size,borderRadius:"50%",background:bgs[seed%bgs.length],display:"flex",alignItems:"flex-end",justifyContent:"center",overflow:"hidden",flexShrink:0,border:"3px solid #f0f4f8"}}>
      <svg width={size*0.7} height={size*0.75} viewBox="0 0 60 65" fill="none">
        <ellipse cx="30" cy="22" rx="12" ry="13" fill="rgba(255,255,255,0.55)"/>
        <ellipse cx="30" cy="70" rx="24" ry="20" fill="rgba(255,255,255,0.45)"/>
      </svg>
    </div>
  );
}

// ─── PAGE RENDEZ-VOUS ─────────────────────────────────────────────────────────
function PageRendezVous() {
  const [showAll, setShowAll] = useState(false);
  const [selectedPrat, setSelectedPrat] = useState<Praticien|null>(null);
  const [detailRdv, setDetailRdv] = useState<RDV|null>(null);
  const [detailStatus, setDetailStatus] = useState<"upcoming"|"completed"|"cancelled">("upcoming");
  const [showCancel, setShowCancel] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [activeTab, setActiveTab] = useState<"upcoming"|"completed"|"cancelled">("upcoming");
  const [currentPage, setCurrentPage] = useState(1);
  const [subView, setSubView] = useState<null|"passes"|"annules">(null);

  const PratCard = ({ p, idx }: { p: Praticien; idx: number }) => (
    <div style={{background:"white",border:"1px solid #e8ecf2",borderRadius:16,padding:"20px 16px",display:"flex",flexDirection:"column",alignItems:"center",gap:10,cursor:"pointer"}}>
      <PratPhoto size={80} seed={idx}/>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:13,fontWeight:700,color:"#1a202c",marginBottom:2}}>{p.name}</div>
        <div style={{fontSize:11,color:"#718096",marginBottom:10}}>{p.role}</div>
        <div style={{display:"inline-flex",alignItems:"center",gap:5,padding:"5px 10px",borderRadius:20,background:"#eef2f7",fontSize:10,color:"#4a6b8a",fontWeight:500,marginBottom:10}}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {p.lieu}
        </div>
      </div>
      <button onClick={()=>setSelectedPrat(p)} style={{width:"100%",padding:"9px",borderRadius:9,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:12,fontWeight:600}}>Prendre un RDV</button>
    </div>
  );

  const RdvRow = ({ r, showActions = true }: { r: RDV; showActions?: boolean }) => (
    <div style={{display:"flex",alignItems:"center",gap:16,padding:"14px 18px",border:"1px solid #e8ecf0",borderRadius:12,background:"white"}}>
      <div style={{textAlign:"center",minWidth:38}}>
        <div style={{fontSize:11,color:"#718096",fontWeight:500}}>{r.day}</div>
        <div style={{fontSize:22,fontWeight:800,color:"#1e3a5f",lineHeight:1.1}}>{r.date}</div>
      </div>
      <div style={{flex:1}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
          <span style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"#4a5568"}}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {r.start} - {r.end}
          </span>
          <span style={{fontSize:11,color:"#a0aec0"}}>{r.type}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span style={{fontSize:12,fontWeight:600,color:"#1a202c"}}>{r.praticien}</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:4,marginTop:3}}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4a6b8a" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span style={{fontSize:11,color:"#4a6b8a",textDecoration:"underline",cursor:"pointer"}}>{r.lieu}</span>
        </div>
      </div>
      <div style={{display:"flex",gap:6}}>
        {showActions && (
          <>
            <button onClick={()=>{setDetailRdv(r);setShowEdit(true);}} style={{width:30,height:30,borderRadius:7,background:"#f4f6f9",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#718096"}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button onClick={()=>setShowCancel(true)} style={{width:30,height:30,borderRadius:7,background:"#f4f6f9",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#718096"}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            </button>
          </>
        )}
        <button onClick={()=>{setDetailRdv(r);setDetailStatus(r.status||"upcoming");}} style={{width:30,height:30,borderRadius:7,background:"#f4f6f9",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#718096"}}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
    </div>
  );

  if (subView === "passes") {
    const groups = groupRdvByMonth(rdvPasses);
    return (
      <>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
          <div>
            <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Rendez-vous passés</h2>
            <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Consultez vos rendez-vous passés</p>
          </div>
          <button style={{padding:"10px 20px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Prendre un nouveau RDV
          </button>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"16px 0"}}>
          <button onClick={()=>setSubView(null)} style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#1a202c",fontWeight:500}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
            Retour
          </button>
          <div style={{display:"flex",gap:0,background:"#f0f4f8",borderRadius:10,padding:3}}>
            {(["Prochain","Passés","Annulés"] as const).map(t=>{
              const active = t==="Passés";
              return (
                <button key={t} onClick={()=>{if(t==="Prochain")setSubView(null);if(t==="Annulés")setSubView("annules");}} style={{padding:"7px 20px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:active?"white":"transparent",color:active?"#1e3a5f":"#718096",boxShadow:active?"0 1px 4px rgba(0,0,0,0.1)":"none"}}>{t}</button>
              );
            })}
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {groups.map((g,gi)=>(
            <div key={gi}>
              {gi>0 && <div style={{fontSize:13,fontWeight:600,color:"#1a202c",margin:"4px 0 10px"}}>{g.label}</div>}
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {g.items.map((r,ri)=><RdvRow key={ri} r={r} showActions={false}/>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:24}}>
          <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>‹ Précédent</button>
          {[1,2,"..."].map((p,i)=>(
            <button key={i} onClick={()=>typeof p==="number"&&setCurrentPage(p)} style={{width:30,height:30,borderRadius:7,border:currentPage===p?"none":"1px solid #e2e8f0",background:currentPage===p?"#1e3a5f":"white",color:currentPage===p?"white":"#4a5568",cursor:"pointer",fontSize:12,fontWeight:currentPage===p?700:400}}>{p}</button>
          ))}
          <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>Suivant ›</button>
        </div>
        {detailRdv && <RdvDetailModal rdv={detailRdv} status="completed" onClose={()=>setDetailRdv(null)}/>}
      </>
    );
  }

  if (subView === "annules") {
    const groups = groupRdvByMonth(rdvAnnules);
    return (
      <>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
          <div>
            <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Rendez-vous annulés</h2>
            <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Consultez vos rendez-vous annulés</p>
          </div>
          <button style={{padding:"10px 20px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Prendre un nouveau RDV
          </button>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"16px 0"}}>
          <button onClick={()=>setSubView(null)} style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#1a202c",fontWeight:500}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
            Retour
          </button>
          <div style={{display:"flex",gap:0,background:"#f0f4f8",borderRadius:10,padding:3}}>
            {(["Prochain","Passés","Annulés"] as const).map(t=>{
              const active = t==="Annulés";
              return (
                <button key={t} onClick={()=>{if(t==="Prochain")setSubView(null);if(t==="Passés")setSubView("passes");}} style={{padding:"7px 20px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:active?"white":"transparent",color:active?"#1e3a5f":"#718096",boxShadow:active?"0 1px 4px rgba(0,0,0,0.1)":"none"}}>{t}</button>
              );
            })}
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {groups.map((g,gi)=>(
            <div key={gi}>
              {gi>0 && <div style={{fontSize:13,fontWeight:600,color:"#1a202c",margin:"4px 0 10px"}}>{g.label}</div>}
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {g.items.map((r,ri)=><RdvRow key={ri} r={r} showActions={false}/>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:24}}>
          <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>‹ Précédent</button>
          {[1,2,"..."].map((p,i)=>(
            <button key={i} onClick={()=>typeof p==="number"&&setCurrentPage(p)} style={{width:30,height:30,borderRadius:7,border:currentPage===p?"none":"1px solid #e2e8f0",background:currentPage===p?"#1e3a5f":"white",color:currentPage===p?"white":"#4a5568",cursor:"pointer",fontSize:12,fontWeight:currentPage===p?700:400}}>{p}</button>
          ))}
          <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>Suivant ›</button>
        </div>
        {detailRdv && <RdvDetailModal rdv={detailRdv} status="cancelled" onClose={()=>setDetailRdv(null)}/>}
      </>
    );
  }

  return (
    <>
      <div style={{marginBottom:4}}>
        <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Prendre Rendez-vous</h2>
        <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Réservez ou gérez vos rendez-vous avec nos praticiens partenaires.</p>
      </div>
      {!showAll ? (
        <>
          <div style={{background:"white",borderRadius:16,padding:"18px 20px",marginTop:16,marginBottom:20,boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
              <button onClick={()=>setShowAll(true)} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#1a202c",fontWeight:600,display:"flex",alignItems:"center",gap:4}}>
                Voir tous
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
              {praticiens.map((p,i)=><PratCard key={i} p={p} idx={i}/>)}
            </div>
          </div>
          <div style={{display:"flex",gap:8,marginBottom:16}}>
            {([
              {key:"upcoming" as const, label:"À venir", count:rdvList.length},
              {key:"completed" as const, label:"Passés", count:rdvPasses.length},
              {key:"cancelled" as const, label:"Annulés", count:rdvAnnules.length},
            ]).map(tab=>(
              <button key={tab.key}
                onClick={()=>{
                  if(tab.key==="completed"){setSubView("passes");return;}
                  if(tab.key==="cancelled"){setSubView("annules");return;}
                  setActiveTab(tab.key);
                }}
                style={{padding:"8px 16px",borderRadius:20,border:activeTab===tab.key&&tab.key==="upcoming"?"none":"1px solid #e2e8f0",background:activeTab===tab.key&&tab.key==="upcoming"?"#1e3a5f":"white",color:activeTab===tab.key&&tab.key==="upcoming"?"white":"#4a5568",fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                {tab.label}
                <span style={{background:activeTab===tab.key&&tab.key==="upcoming"?"rgba(255,255,255,0.2)":"#f0f0f0",padding:"2px 8px",borderRadius:10,fontSize:11}}>{tab.count}</span>
              </button>
            ))}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {rdvList.map((r,i)=><RdvRow key={i} r={r} showActions={true}/>)}
          </div>
        </>
      ) : (
        <>
          <div style={{marginTop:8,marginBottom:16}}>
            <button onClick={()=>setShowAll(false)} style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#1a202c",fontWeight:500}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              Retour
            </button>
          </div>
          <div style={{background:"white",borderRadius:16,padding:"20px",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
              {[...praticiens,...praticiens,...praticiens].map((p,i)=><PratCard key={i} p={p} idx={i%4}/>)}
            </div>
          </div>
        </>
      )}
      {detailRdv && !showEdit && (
        <RdvDetailModal rdv={detailRdv} status="upcoming" onClose={()=>setDetailRdv(null)} onEdit={()=>setShowEdit(true)} onCancel={()=>{setDetailRdv(null);setShowCancel(true);}}/>
      )}
      {showCancel && <RdvCancelModal onClose={()=>setShowCancel(false)} onConfirm={()=>setShowCancel(false)}/>}
      {showEdit && detailRdv && <RdvEditModal rdv={detailRdv} onClose={()=>{setShowEdit(false);setDetailRdv(null);}}/>}
      {selectedPrat && <RdvModal praticien={selectedPrat} onClose={()=>setSelectedPrat(null)}/>}
    </>
  );
}

// ─── PAGE BILANS ──────────────────────────────────────────────────────────────
function PageBilans() {
  const [selectedBilan, setSelectedBilan] = useState<Bilan|null>(null);
  const [showPdf, setShowPdf] = useState(false);
  const [currentPage, setCurrentPage] = useState(2);
  const [filterPeriode, setFilterPeriode] = useState("Filtrer par période");
  const [filterOpen, setFilterOpen] = useState(false);
  const periodes = ["Toutes les périodes","Derniers 3 mois","Derniers 6 mois","Dernière année"];

  const ActionBtn = ({ onClick, icon }: { onClick:()=>void; icon: ReactNode }) => (
    <button onClick={onClick} style={{width:28,height:28,borderRadius:7,background:"#f0f4f8",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a6b8a"}}>
      {icon}
    </button>
  );

  return (
    <>
      <div style={{marginBottom:20}}>
        <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Mes bilans</h2>
        <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Retrouvez ici l'ensemble de vos bilans et comptes rendus de suivi.</p>
      </div>

      {/* Filter */}
      <div style={{position:"relative",display:"inline-block",marginBottom:20}}>
        <button onClick={()=>setFilterOpen(!filterOpen)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",border:"1px solid #e2e8f0",borderRadius:9,background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",fontWeight:500}}>
          {filterPeriode}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{transform:filterOpen?"rotate(180deg)":"none"}}><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        {filterOpen && (
          <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,background:"white",border:"1px solid #e2e8f0",borderRadius:9,boxShadow:"0 4px 16px rgba(0,0,0,0.1)",zIndex:10,minWidth:200,overflow:"hidden"}}>
            {periodes.map(p=>(
              <div key={p} onClick={()=>{setFilterPeriode(p);setFilterOpen(false);}} style={{padding:"10px 16px",cursor:"pointer",fontSize:12,color:filterPeriode===p?"#1e3a5f":"#4a5568",fontWeight:filterPeriode===p?600:400,background:filterPeriode===p?"#f0f4f8":"white"}}>
                {p}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{background:"white",borderRadius:14,boxShadow:"0 1px 4px rgba(0,0,0,0.06)",overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{borderBottom:"1px solid #f0f0f0"}}>
              {["Date du bilan","Type de bilan","Motif","Praticien","Action"].map(h=>(
                <th key={h} style={{textAlign:"left",fontSize:11,color:"#a0aec0",fontWeight:600,padding:"14px 20px"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bilans.map((b,i)=>(
              <tr key={i} style={{borderBottom:"1px solid #f8f8f8"}}
                onMouseEnter={e=>(e.currentTarget.style.background="#fafbfc")}
                onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{b.date}</td>
                <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{b.type}</td>
                <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{b.motif}</td>
                <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{b.praticien}</td>
                <td style={{padding:"13px 20px"}}>
                  <div style={{display:"flex",gap:6}}>
                    <ActionBtn onClick={()=>setSelectedBilan(b)} icon={
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    }/>
                    <ActionBtn onClick={()=>setShowPdf(true)} icon={
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    }/>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:20}}>
        <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",display:"flex",alignItems:"center",gap:4}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          Précédent
        </button>
        {[1,2,"..."].map((p,i)=>(
          <button key={i} onClick={()=>typeof p==="number"&&setCurrentPage(p)} style={{width:30,height:30,borderRadius:7,border:currentPage===p?"none":"1px solid #e2e8f0",background:currentPage===p?"#1e3a5f":"white",color:currentPage===p?"white":"#4a5568",cursor:"pointer",fontSize:12,fontWeight:currentPage===p?700:400}}>{p}</button>
        ))}
        <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",display:"flex",alignItems:"center",gap:4}}>
          Suivant
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>

      {selectedBilan && <BilanDetailModal bilan={selectedBilan} onClose={()=>setSelectedBilan(null)}/>}
      {showPdf && <PdfViewerModal onClose={()=>setShowPdf(false)}/>}
    </>
  );
}

// ─── PAGE DOCUMENTS ───────────────────────────────────────────────────────────
function PageDocuments() {
  const [showPdf, setShowPdf] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const [currentPage, setCurrentPage] = useState(2);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterPeriode, setFilterPeriode] = useState("Filtrer par période");
  const periodes = ["Toutes les périodes","Derniers 3 mois","Derniers 6 mois","Dernière année"];

  const ActionBtn = ({ onClick, icon }: { onClick:()=>void; icon: ReactNode }) => (
    <button onClick={onClick} style={{width:28,height:28,borderRadius:7,background:"#f0f4f8",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#4a6b8a"}}>
      {icon}
    </button>
  );

  return (
    <>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:20}}>
        <div>
          <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Mes documents</h2>
          <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Retrouvez ici tous vos documents médicaux.</p>
        </div>
        {/* Toggle pour demo de l'état vide */}
        <button onClick={()=>setShowEmpty(!showEmpty)} style={{padding:"8px 14px",borderRadius:9,background:"#f0f4f8",border:"none",cursor:"pointer",fontSize:11,color:"#4a6b8a",fontWeight:500}}>
          {showEmpty ? "Voir avec documents" : "Voir état vide"}
        </button>
      </div>

      {/* Filter */}
      <div style={{position:"relative",display:"inline-block",marginBottom:20}}>
        <button onClick={()=>setFilterOpen(!filterOpen)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",border:"1px solid #e2e8f0",borderRadius:9,background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",fontWeight:500}}>
          {filterPeriode}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{transform:filterOpen?"rotate(180deg)":"none"}}><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        {filterOpen && (
          <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,background:"white",border:"1px solid #e2e8f0",borderRadius:9,boxShadow:"0 4px 16px rgba(0,0,0,0.1)",zIndex:10,minWidth:200,overflow:"hidden"}}>
            {periodes.map(p=>(
              <div key={p} onClick={()=>{setFilterPeriode(p);setFilterOpen(false);}} style={{padding:"10px 16px",cursor:"pointer",fontSize:12,color:filterPeriode===p?"#1e3a5f":"#4a5568",fontWeight:filterPeriode===p?600:400,background:filterPeriode===p?"#f0f4f8":"white"}}>
                {p}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{background:"white",borderRadius:14,boxShadow:"0 1px 4px rgba(0,0,0,0.06)",overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{borderBottom:"1px solid #f0f0f0"}}>
              {["Date du document","Nom du document","Type","Praticien","Action"].map(h=>(
                <th key={h} style={{textAlign:"left",fontSize:11,color:"#a0aec0",fontWeight:600,padding:"14px 20px"}}>{h}</th>
              ))}
            </tr>
          </thead>
          {!showEmpty && (
            <tbody>
              {docFiles.map((d,i)=>(
                <tr key={i} style={{borderBottom:"1px solid #f8f8f8"}}
                  onMouseEnter={e=>(e.currentTarget.style.background="#fafbfc")}
                  onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                  <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{d.date}</td>
                  <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568",maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.nom}</td>
                  <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{d.type}</td>
                  <td style={{padding:"13px 20px",fontSize:12,color:"#4a5568"}}>{d.praticien}</td>
                  <td style={{padding:"13px 20px"}}>
                    <div style={{display:"flex",gap:6}}>
                      <ActionBtn onClick={()=>setShowPdf(true)} icon={
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      }/>
                      <ActionBtn onClick={()=>{}} icon={
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      }/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
        {showEmpty && (
          <div style={{padding:"60px 20px",textAlign:"center"}}>
            <div style={{width:64,height:64,margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c8d4de" strokeWidth="1.5">
                <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
                <circle cx="12" cy="13" r="3" stroke="#c8d4de" strokeWidth="1.5"/>
                <line x1="10.5" y1="14.5" x2="8" y2="17" stroke="#c8d4de" strokeWidth="1.5"/>
              </svg>
            </div>
            <div style={{fontSize:14,fontWeight:600,color:"#4a5568",marginBottom:6}}>Aucun document disponible pour le moment.</div>
            <div style={{fontSize:12,color:"#a0aec0"}}>Vos documents apparaîtront ici dès qu'ils seront ajoutés par votre praticien.</div>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:20}}>
        <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",display:"flex",alignItems:"center",gap:4}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          Précédent
        </button>
        {[1,2,"..."].map((p,i)=>(
          <button key={i} onClick={()=>typeof p==="number"&&setCurrentPage(p)} style={{width:30,height:30,borderRadius:7,border:currentPage===p?"none":"1px solid #e2e8f0",background:currentPage===p?"#1e3a5f":"white",color:currentPage===p?"white":"#4a5568",cursor:"pointer",fontSize:12,fontWeight:currentPage===p?700:400}}>{p}</button>
        ))}
        <button style={{padding:"6px 14px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568",display:"flex",alignItems:"center",gap:4}}>
          Suivant
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>

      {showPdf && <PdfViewerModal onClose={()=>setShowPdf(false)} title="Diagnostic kinésithérapique"/>}
    </>
  );
}

// ─── PAGE PARAMÈTRES ──────────────────────────────────────────────────────────
function PageParametres() {
  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const [toggles, setToggles] = useState({
    push: true,
    email: true,
    rdv: true,
    documents: true,
  });

  const Toggle = ({ on, onChange }: { on: boolean; onChange: () => void }) => (
    <div onClick={onChange} style={{
      width:44,height:24,borderRadius:12,
      background:on?"#1e3a5f":"#cbd5e0",
      cursor:"pointer",position:"relative",
      transition:"background 0.2s",flexShrink:0,
    }}>
      <div style={{
        position:"absolute",top:3,
        left:on?20:3,width:18,height:18,
        borderRadius:"50%",background:"white",
        boxShadow:"0 1px 4px rgba(0,0,0,0.2)",
        transition:"left 0.2s",
      }}/>
    </div>
  );

  const PwdField = ({ label, value, onChange, show, onToggle, required }: {
    label:string; value:string; onChange:(v:string)=>void; show:boolean; onToggle:()=>void; required?:boolean;
  }) => (
    <div style={{marginBottom:16}}>
      <label style={{fontSize:12,fontWeight:500,color:"#4a5568",display:"block",marginBottom:6}}>{label}{required&&<span style={{color:"#e53e3e"}}> *</span>}</label>
      <div style={{display:"flex",alignItems:"center",border:"1px solid #e2e8f0",borderRadius:9,overflow:"hidden",background:"white"}}>
        <input
          type={show?"text":"password"}
          value={value}
          onChange={e=>onChange(e.target.value)}
          placeholder="••••••••••••••••"
          style={{flex:1,padding:"11px 14px",border:"none",outline:"none",fontSize:13,color:"#1a202c",background:"transparent"}}
        />
        <button onClick={onToggle} style={{background:"none",border:"none",cursor:"pointer",padding:"0 14px",color:"#a0aec0"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {show
              ? <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
              : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
            }
          </svg>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div style={{marginBottom:24}}>
        <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Mes paramètres</h2>
        <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Personnalisez la sécurité et les notifications de votre compte.</p>
      </div>

      {/* Sécurité du compte */}
      <div style={{background:"white",borderRadius:14,boxShadow:"0 1px 4px rgba(0,0,0,0.06)",padding:"28px 32px",marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:28}}>
          <div style={{fontSize:15,fontWeight:700,color:"#1a202c"}}>Sécurité du compte</div>
          <div style={{fontSize:11,color:"#718096"}}>Mettez à jour votre mot de passe régulièrement</div>
        </div>
        <div style={{display:"flex",gap:40,alignItems:"flex-start"}}>
          {/* Avatar section */}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,minWidth:160}}>
            <div style={{position:"relative"}}>
              <MalePhoto size={100}/>
              <button style={{position:"absolute",bottom:4,right:4,width:26,height:26,borderRadius:"50%",background:"#1e3a5f",border:"2px solid white",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
            </div>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:13,fontWeight:700,color:"#1a202c"}}>Nom Complet</div>
              <div style={{fontSize:11,color:"#718096"}}>Exemple.patient@gmail.com</div>
            </div>
          </div>
          {/* Password fields */}
          <div style={{flex:1,maxWidth:420}}>
            <PwdField label="Ancien mot de passe" value={oldPwd} onChange={setOldPwd} show={showOld} onToggle={()=>setShowOld(!showOld)}/>
            <PwdField label="Nouveau mot de passe" value={newPwd} onChange={setNewPwd} show={showNew} onToggle={()=>setShowNew(!showNew)} required/>
            <PwdField label="Confirmer le nouveau mot de passe" value={confirmPwd} onChange={setConfirmPwd} show={showConfirm} onToggle={()=>setShowConfirm(!showConfirm)} required/>
            <button
              onClick={()=>setSaved(true)}
              style={{width:"100%",padding:"13px",borderRadius:10,background:"#1e3a5f",color:"white",border:"none",cursor:"pointer",fontSize:13,fontWeight:600,marginTop:4}}>
              {saved ? "✓ Mot de passe mis à jour" : "Changer mon mot de passe"}
            </button>
            {saved && <p style={{fontSize:11,color:"#38a169",textAlign:"center",margin:"8px 0 0"}}>Votre mot de passe a été mis à jour avec succès.</p>}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div style={{background:"white",borderRadius:14,boxShadow:"0 1px 4px rgba(0,0,0,0.06)",padding:"28px 32px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:28}}>
          <div style={{fontSize:15,fontWeight:700,color:"#1a202c"}}>Notifications</div>
          <div style={{fontSize:11,color:"#718096"}}>Gérez vos préférences de notification</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          {([
            { key:"push" as const, label:"Push notifications", desc:"Autoriser les notifications système" },
            { key:"rdv" as const, label:"Rendez-vous", desc:"Rappels pour vos rendez-vous à venir" },
            { key:"email" as const, label:"Notifications par e-mail", desc:"Recevez les mises à jour par e-mail" },
            { key:"documents" as const, label:"Documents médicaux", desc:"Alertes pour les nouveaux documents" },
          ]).map(n=>(
            <div key={n.key} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:"#1a202c",marginBottom:2}}>{n.label}</div>
                <div style={{fontSize:11,color:"#4a6b8a"}}>{n.desc}</div>
              </div>
              <Toggle on={toggles[n.key]} onChange={()=>setToggles(t=>({...t,[n.key]:!t[n.key]}))}/>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── PAGE NOTIFICATIONS ───────────────────────────────────────────────────────
function PageNotifications({ onBack, onPreBilan }: { onBack:()=>void; onPreBilan:()=>void }) {
  const [filter, setFilter] = useState<"toutes"|"non lues"|"lues">("toutes");
  const [page, setPage] = useState(2);

  const filtered = notifications.filter(n => {
    if(filter==="non lues") return !n.read;
    if(filter==="lues") return n.read;
    return true;
  });

  return (
    <>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div>
          <h2 style={{fontSize:18,fontWeight:700,color:"#1a202c",margin:0}}>Historique des notifications</h2>
          <p style={{fontSize:12,color:"#718096",margin:"4px 0 0"}}>Consultez toutes vos notifications liées à vos rendez-vous et activités.</p>
        </div>
        <div style={{display:"flex",background:"#f0f4f8",borderRadius:10,padding:3,gap:2}}>
          {(["toutes","non lues","lues"] as const).map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"7px 16px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:filter===f?"white":"transparent",color:filter===f?"#1e3a5f":"#718096",boxShadow:filter===f?"0 1px 4px rgba(0,0,0,0.1)":"none",textTransform:"capitalize"}}>
              {f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#4a6b8a",fontWeight:500,marginBottom:16}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        Retour
      </button>
      <div style={{background:"white",borderRadius:14,boxShadow:"0 1px 4px rgba(0,0,0,0.06)",overflow:"hidden"}}>
        {filtered.map((n,i)=>(
          <div key={i} style={{display:"flex",alignItems:"flex-start",gap:14,padding:"16px 20px",borderBottom:"1px solid #f8f8f8",background:!n.read?"#fafbfc":"white"}}>
            <NotifIcon type={n.type}/>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <span style={{fontSize:13,fontWeight:700,color:"#1a202c"}}>{n.title}</span>
                {n.hasAction && (
                  <button onClick={onPreBilan} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"#4a6b8a",fontWeight:600,textDecoration:"underline",display:"flex",alignItems:"center",gap:4}}>
                    Remplir le formulaire
                    {!n.read && <div style={{width:8,height:8,borderRadius:"50%",background:"#e53e3e"}}/>}
                  </button>
                )}
              </div>
              <p style={{fontSize:12,color:"#718096",margin:"4px 0 6px",lineHeight:1.5}}
                dangerouslySetInnerHTML={{__html:n.desc.replace(/(\d+ octobre)/g,"<strong>$1</strong>").replace(/(Cristine ALBERT|Emilie Acquacalda)/g,"<strong>$1</strong>")}}/>
              <span style={{fontSize:11,color:"#a0aec0"}}>{n.time}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:20}}>
        <button style={{padding:"6px 12px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>‹ Précédent</button>
        {[1,2,"..."].map((p,i)=>(
          <button key={i} onClick={()=>typeof p==="number"&&setPage(p)} style={{width:30,height:30,borderRadius:7,border:page===p?"none":"1px solid #e2e8f0",background:page===p?"#1e3a5f":"white",color:page===p?"white":"#4a5568",cursor:"pointer",fontSize:12,fontWeight:page===p?700:400}}>{p}</button>
        ))}
        <button style={{padding:"6px 12px",borderRadius:7,border:"1px solid #e2e8f0",background:"white",cursor:"pointer",fontSize:12,color:"#4a5568"}}>Suivant ›</button>
      </div>
    </>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function PatientDashboard() {
  const [page, setPage] = useState<Page>("accueil");
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showPreBilan, setShowPreBilan] = useState(false);

  const handleViewAllNotif = () => { setShowNotifDropdown(false); setPage("notifications"); };

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"#f4f6f9",fontFamily:"system-ui,sans-serif"}}>
      <Sidebar activePage={page} onNavigate={setPage}/>
      <div style={{marginLeft:220,flex:1,padding:"24px 28px",minWidth:0}} onClick={()=>showNotifDropdown&&setShowNotifDropdown(false)}>
        <Topbar
          title="Bonjour, Nom"
          subtitle="Voici un aperçu de votre tableau de bord."
          showNotifDot={true}
          onNotifClick={e=>{(e as any).stopPropagation();setShowNotifDropdown(!showNotifDropdown);}}
          showNotifDropdown={showNotifDropdown}
          onCloseNotif={()=>setShowNotifDropdown(false)}
          onViewAllNotif={handleViewAllNotif}
        />
        {page==="accueil"       && <PageAccueil onNavigate={setPage}/>}
        {page==="rendezVous"    && <PageRendezVous/>}
        {page==="bilans"        && <PageBilans/>}
        {page==="documents"     && <PageDocuments/>}
        {page==="parametres"    && <PageParametres/>}
        {page==="notifications" && <PageNotifications onBack={()=>setPage("accueil")} onPreBilan={()=>setShowPreBilan(true)}/>}
      </div>
      {showPreBilan && <PreBilanModal onClose={()=>setShowPreBilan(false)}/>}
    </div>
  );
}