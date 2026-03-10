"use client";
import { useState, ReactNode } from "react";
import {
  Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, ComposedChart, Line,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// ─── TYPES ───────────────────────────────────────────────────────────────────
interface KPICardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: ReactNode;
}
interface Activity {
  date: string;
  praticien: string;
  patient: string;
  type: string;
  statut: "Envoyé" | "En attente";
  ca: string;
}
interface ModalProps {
  activity: Activity;
  onClose: () => void;
}

// ─── DATA ────────────────────────────────────────────────────────────────────
const bilanData = [
  { month: "Jan", generes: 15, envoyes: 10 },
  { month: "Fév", generes: 20, envoyes: 14 },
  { month: "Mar", generes: 28, envoyes: 20 },
  { month: "Avr", generes: 22, envoyes: 18 },
  { month: "Mai", generes: 35, envoyes: 28 },
  { month: "Juin", generes: 40, envoyes: 32 },
  { month: "Juil", generes: 38, envoyes: 30 },
  { month: "Aoû", generes: 45, envoyes: 36 },
  { month: "Sep", generes: 50, envoyes: 42 },
  { month: "Oct", generes: 55, envoyes: 46 },
  { month: "Nov", generes: 48, envoyes: 40 },
  { month: "Déc", generes: 42, envoyes: 35 },
];

const patientAreaData = [
  { month: "Juin", patients: 65, bar: 100 },
  { month: "Juil", patients: 75, bar: 100 },
  { month: "Aoû", patients: 48, bar: 100 },
  { month: "Sep", patients: 52, bar: 100 },
  { month: "Oct", patients: 93, bar: 100 },
  { month: "Juin", patients: 68, bar: 100 },
  { month: "Nov", patients: 100, bar: 100 },
  { month: "Déc", patients: 88, bar: 100 },
];

function PatientTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div style={{background:"#2d3748", color:"white", padding:"6px 14px", borderRadius:8, fontSize:13, fontWeight:600, boxShadow:"0 4px 12px rgba(0,0,0,0.15)", pointerEvents:"none"}}>
        {payload[0].value} Patients
      </div>
    );
  }
  return null;
}

const bilanChartConfig = {
  generes: { label: "Bilans générés", color: "#435572" },
  envoyes: { label: "Bilans envoyés", color: "#8E9FB9" },
} satisfies ChartConfig;

const patientsData = [
  { month: "Juin", value: 40 },
  { month: "Juil", value: 55 },
  { month: "Aoû", value: 45 },
  { month: "Sep", value: 70 },
  { month: "Oct", value: 93 },
  { month: "Nov", value: 75 },
  { month: "Déc", value: 60 },
];

const caData = [
  { month: "Juin", value: 6000 },
  { month: "Juil", value: 8000 },
  { month: "Aoû", value: 7000 },
  { month: "Sep", value: 10000 },
  { month: "Oct", value: 12450 },
  { month: "Nov", value: 9000 },
  { month: "Déc", value: 7500 },
];

const depensesData = [
  { month: "Jan", value: 3200 },
  { month: "Fév", value: 4800 },
  { month: "Mar", value: 3900 },
  { month: "Avr", value: 8500 },
  { month: "Mai", value: 5200 },
];

const tresoData = [
  { month: "Juin", value: 12000 },
  { month: "Juil", value: 14000 },
  { month: "Aoû", value: 11000 },
  { month: "Sep", value: 16000 },
  { month: "Oct", value: 14900 },
  { month: "Nov", value: 13000 },
  { month: "Déc", value: 11500 },
];

const activities: Activity[] = [
  { date: "05/01/2026", praticien: "Dr. Arnault", patient: "Emilie Acquac...", type: "Initial",  statut: "Envoyé",     ca: "150 €" },
  { date: "22/12/2025", praticien: "Dr. Arnault", patient: "Emilie Acquac...", type: "Suivi",    statut: "En attente", ca: "80 €"  },
  { date: "10/12/2025", praticien: "Dr. Leroy",   patient: "Ariel Aflalo",     type: "Annuel",   statut: "Envoyé",     ca: "120 €" },
  { date: "01/02/2025", praticien: "Dr. Berthelot", patient: "Emilie Acquac...", type: "Initial", statut: "Envoyé",   ca: "150 €" },
  { date: "22/07/2025", praticien: "Dr. Leroy",   patient: "Yacin Aflam",      type: "Initial",  statut: "En attente", ca: "80 €"  },
];

const periodeOptions = ["Cette semaine", "Ce mois", "Ce trimestre", "Cette année"];

// ─── LOGO ────────────────────────────────────────────────────────────────────
function KineeLogo() {
  return (
    <svg width="90" height="38" viewBox="0 0 220 100" fill="none">
      <circle cx="18" cy="12" r="11"  fill="#4a6b8a"/>
      <circle cx="10" cy="34" r="8"   fill="#4a6b8a"/>
      <circle cx="6"  cy="52" r="5.5" fill="#4a6b8a"/>
      <circle cx="4"  cy="66" r="3.5" fill="#4a6b8a"/>
      <text x="36" y="68" fontFamily="Georgia,serif" fontSize="52" fontWeight="700" letterSpacing="-1" fill="#4a6b8a">kinee</text>
      <text x="37" y="86" fontFamily="Arial,sans-serif" fontSize="11" letterSpacing="0.5" fill="#4a6b8a">centres de kinésithérapie</text>
    </svg>
  );
}

// ─── KPI CARD ────────────────────────────────────────────────────────────────
function KPICard({ title, value, change, positive, icon }: KPICardProps) {
  return (
    <div style={{
      background:"linear-gradient(to right, #ffffff, #8E9FB9)",
      borderRadius:24, padding:"27px 22px",
      width:331, height:145,
      border:"1px solid #8F9FB9",
      boxSizing:"border-box",
      display:"flex", flexDirection:"column", gap:10,
      flexShrink:0,
    }}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
        <span style={{fontSize:13, color:"#718096", fontWeight:500}}>{title}</span>
        <div style={{
          width:32, height:32, borderRadius:8,
          background:"#f0f4f8",
          display:"flex", alignItems:"center", justifyContent:"center",
          color:"#4a6b8a",
        }}>{icon}</div>
      </div>
      <div style={{fontSize:28, fontWeight:700, color:"#1a202c", lineHeight:1}}>{value}</div>
      <div style={{
        display:"inline-flex", alignItems:"center", gap:4,
        fontSize:12, fontWeight:600,
        color: positive ? "#38a169" : "#e53e3e",
      }}>
        <span>{positive ? "↑" : "↓"}</span>
        <span>{change}</span>
      </div>
    </div>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
function Badge({ statut }: { statut: "Envoyé" | "En attente" }) {
  const sent = statut === "Envoyé";
  return (
    <span style={{
      padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600,
      background: sent ? "#f0fff4" : "#fffbeb",
      color: sent ? "#38a169" : "#d69e2e",
      border: `1px solid ${sent ? "#c6f6d5" : "#fef3c7"}`,
    }}>{statut}</span>
  );
}

// ─── ACTIVITY MODAL ──────────────────────────────────────────────────────────
function ActivityModal({ activity, onClose }: ModalProps) {
  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.35)",
      display:"flex", alignItems:"center", justifyContent:"center", zIndex:100,
    }} onClick={onClose}>
      <div style={{
        background:"white", borderRadius:16, padding:32, width:480, maxWidth:"90vw",
        boxShadow:"0 8px 40px rgba(0,0,0,0.18)", position:"relative",
      }} onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button onClick={onClose} style={{
          position:"absolute", top:16, right:16,
          background:"none", border:"none", cursor:"pointer",
          color:"#718096", fontSize:18, lineHeight:1,
        }}>✕</button>

        <h2 style={{fontSize:16, fontWeight:700, color:"#1a202c", marginBottom:24}}>
          Voir les détails d'activité
        </h2>

        <div style={{display:"flex", gap:24}}>
          {/* Patient avatar */}
          <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:10, minWidth:120}}>
            <div style={{
              width:72, height:72, borderRadius:"50%",
              background:"linear-gradient(135deg,#b0c4d8,#7a9bbf)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:28, color:"white", fontWeight:700,
            }}>
              {activity.patient.charAt(0)}
            </div>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:13, fontWeight:700, color:"#1a202c"}}>Emilie ACQUACALDA</div>
              <div style={{fontSize:11, color:"#718096"}}>la patiente capturée</div>
            </div>
            <button style={{
              padding:"6px 14px", borderRadius:20,
              background:"#1e3a5f", color:"white",
              border:"none", cursor:"pointer", fontSize:11, fontWeight:600,
            }}>
              Ouvrir fiche patiente
            </button>
          </div>

          {/* Details */}
          <div style={{flex:1, display:"flex", flexDirection:"column", gap:10}}>
            {[
              ["Patient", "Johnna Moran"],
              ["Date du bilan", "12 octobre 2026"],
              ["Type de bilan", "Bilan Initial"],
              ["Motif de consultation", "Lombalgies chroniques"],
              ["Rendez-vous associé", "12 octobre 2026 à 15:00"],
              ["CA estimé", "150 €"],
            ].map(([k, v]) => (
              <div key={k} style={{display:"flex", gap:8}}>
                <span style={{fontSize:12, color:"#718096", minWidth:130}}>{k} :</span>
                <span style={{fontSize:12, color:"#1a202c", fontWeight:500}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ──────────────────────────────────────────────────────────
export default function DashboardDirection() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPeriode, setSelectedPeriode] = useState("Cette semaine");
  const [showPeriodeDD, setShowPeriodeDD] = useState(false);
  const [selectedCentre, setSelectedCentre] = useState("Sélection du centre");
  const [showFullTable, setShowFullTable] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [page, setPage] = useState(1);

  const allActivities = [...activities, ...activities, ...activities].slice(0, 14);

  return (
    <div style={{minHeight:"100vh", width:"100%", background:"#f4f6f9", fontFamily:"system-ui,sans-serif"}}>

      {/* ── TOPBAR ── */}
      <div style={{
        background:"white", borderBottom:"1px solid #e8ecf0",
        padding:"0 24px", height:107, width:'100%',
        display:"flex", alignItems:"center", justifyContent:"space-between",
        position:"sticky", top:0, zIndex:50,
        boxSizing:"border-box",
      }}>
        <img
          src="/images/header-direction.png"
          alt="Tableau de bord - Direction"
          style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
        />
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          {/* Centre selector */}
          <div style={{position:"relative"}}>
            <select
              value={selectedCentre}
              onChange={e => setSelectedCentre(e.target.value)}
              style={{
                appearance:"none", display:"flex", alignItems:"center",
                border:"1px solid #e2e8f0", borderRadius:8, padding:"6px 36px 6px 12px",
                cursor:"pointer", fontSize:13, color:"#4a5568", background:"white",
                minWidth:180, outline:"none",
              }}
            >
              <option value="Sélection du centre">Sélection du centre</option>
              <option value="Centre Nice">Centre Nice</option>
              <option value="Centre Carros">Centre Carros</option>
            </select>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth="2"
              style={{position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", pointerEvents:"none"}}>
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
          {/* Logout button */}
          <button
            onClick={() => window.location.href = '/auth'}
            style={{
              display:"flex", alignItems:"center", gap:6,
              background:"#1e3a5f", color:"white",
              border:"none", borderRadius:8, padding:"7px 14px",
              cursor:"pointer", fontSize:13, fontWeight:600,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Déconnexion
          </button>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{padding:"20px 24px", maxWidth:1200, margin:"0 auto"}}>

        {/* Filter bar */}
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16}}>
          <button onClick={() => setShowFilters(!showFilters)} style={{
            display:"flex", alignItems:"center", gap:6,
            background:"none", border:"none", cursor:"pointer",
            fontSize:13, color:"#4a5568", fontWeight:500,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filtrer
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points={showFilters ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}/>
            </svg>
          </button>

          {/* Export button */}
          <button style={{
            display:"flex", alignItems:"center", gap:8,
            background:"#1e3a5f", color:"white",
            border:"none", borderRadius:8, padding:"8px 16px",
            cursor:"pointer", fontSize:13, fontWeight:600,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Exporter
          </button>
        </div>

        {/* Filter dropdowns */}
        {showFilters && (
          <div style={{
            display:"flex", gap:10, marginBottom:16,
            padding:"14px 16px", background:"white",
            borderRadius:10, border:"1.5px dashed #c5d0dc",
            flexWrap:"wrap",
          }}>
            {/* Période */}
            <div style={{position:"relative"}}>
              <div onClick={() => setShowPeriodeDD(!showPeriodeDD)} style={{
                display:"flex", alignItems:"center", gap:6,
                border:"1px solid #e2e8f0", borderRadius:7, padding:"6px 12px",
                cursor:"pointer", fontSize:12, color:"#4a5568", background:"white", minWidth:130,
              }}>
                <span>{selectedPeriode}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
              {showPeriodeDD && (
                <div style={{
                  position:"absolute", top:"calc(100% + 4px)", left:0,
                  background:"white", border:"1px solid #e2e8f0",
                  borderRadius:8, boxShadow:"0 4px 16px rgba(0,0,0,0.1)",
                  zIndex:20, minWidth:150,
                }}>
                  {periodeOptions.map(o => (
                    <div key={o} onClick={() => { setSelectedPeriode(o); setShowPeriodeDD(false); }} style={{
                      padding:"8px 14px", fontSize:12, cursor:"pointer",
                      color: selectedPeriode === o ? "#1e3a5f" : "#4a5568",
                      fontWeight: selectedPeriode === o ? 600 : 400,
                      background: selectedPeriode === o ? "#f0f4f8" : "white",
                    }}>{o}</div>
                  ))}
                </div>
              )}
            </div>

            {["Praticien", "Centre"].map(f => (
              <div key={f} style={{
                display:"flex", alignItems:"center", gap:6,
                border:"1px solid #e2e8f0", borderRadius:7, padding:"6px 12px",
                cursor:"pointer", fontSize:12, color:"#4a5568", background:"white",
              }}>
                {f}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
            ))}

            <button style={{
              padding:"6px 16px", borderRadius:7,
              background:"#1e3a5f", color:"white",
              border:"none", cursor:"pointer", fontSize:12, fontWeight:600,
            }}>Appliquer</button>
          </div>
        )}

        {/* ── KPI CARDS ── */}
        <div style={{display:"flex", gap:10, marginBottom:20, flexWrap:"nowrap"}}>
          <KPICard title="Patients" value="243" change="50%" positive={true}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}/>
          <KPICard title="Bilans générés" value="37" change="10%" positive={false}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}/>
          <KPICard title="Bilans envoyés" value="63" change="50%" positive={true}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>}/>
          <KPICard title="CA estimé" value="38 300 €" change="50%" positive={true}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>}/>
        </div>

        {/* ── CHARTS ROW 1 ── */}
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14}}>
          {/* Bilans générés vs envoyés */}
          <div style={{background:"white", borderRadius:12, padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
              <span style={{fontSize:13, fontWeight:600, color:"#1a202c"}}>
                Bilans générés vs bilans envoyés
              </span>
              <div style={{display:"flex", gap:16}}>
                {[["#435572","Bilans générés"],["#8E9FB9","Bilans envoyés"]].map(([c,l])=>(
                  <div key={l} style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:10,height:10,borderRadius:2,background:c}}/>
                    <span style={{fontSize:11,color:"#718096"}}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <ChartContainer config={bilanChartConfig} style={{width:'766px', height:'197px'}}>
              <BarChart accessibilityLayer data={bilanData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} tick={{fontSize:10,fill:"#a0aec0"}}/>
                <YAxis ticks={[0,20,40,60]} tickLine={false} axisLine={false} tick={{fontSize:10,fill:"#a0aec0"}}/>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="generes" stackId="a" fill="var(--color-generes)" radius={[0,0,4,4]} />
                <Bar dataKey="envoyes" stackId="a" fill="var(--color-envoyes)" radius={[4,4,0,0]} />
              </BarChart>
            </ChartContainer>
          </div>

          {/* Nombre de patients par période */}
          <div style={{background:"white", borderRadius:16, border:"1px solid #e8edf3", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", padding:"24px 20px 16px", width:453, height:331, boxSizing:"border-box", fontFamily:"system-ui, sans-serif"}}>
            <div style={{color:"#3a4a5c", fontSize:15, fontWeight:600, marginBottom:20}}>
              Nombre de patients par période
            </div>
            <ResponsiveContainer width="100%" height={170}>
              <ComposedChart data={patientAreaData} margin={{top:15, right:8, left:-28, bottom:0}}>
                <defs>
                  <linearGradient id="patGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c7d9f0" stopOpacity={0.25}/>
                    <stop offset="100%" stopColor="#e8f0fa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#edf1f7" strokeDasharray="0"/>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill:"#9aabb8", fontSize:12, fontWeight:400}} dy={8}/>
                <YAxis axisLine={false} tickLine={false} tick={{fill:"#9aabb8", fontSize:11}} ticks={[0,20,40,60,80,100]} dx={-4}/>
                <Tooltip content={<PatientTooltip/>} cursor={false}/>
                <Bar dataKey="bar" fill="#F1F5F9" radius={[8,8,0,0]} maxBarSize={39}/>
                <Line type="monotone" dataKey="patients" stroke="#435572" strokeWidth={2.5}
                  dot={false} activeDot={{r:7, fill:"#2d3e50", stroke:"white", strokeWidth:2}}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── CHARTS ROW 2 — Table + CA Estimé ── */}
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14}}>
          {/* Suivi détaillé */}
          <div style={{background:"white", borderRadius:12, padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
              <span style={{fontSize:13, fontWeight:600, color:"#1a202c"}}>Suivi détaillé des activités</span>
              <button onClick={() => setShowFullTable(true)} style={{
                background:"none", border:"none", cursor:"pointer",
                fontSize:12, color:"#4a6b8a", fontWeight:500, textDecoration:"underline",
              }}>Voir plus</button>
            </div>
            <table style={{width:"100%", borderCollapse:"collapse"}}>
              <thead>
                <tr>
                  {["Date","Praticien","Patient","Type de bilan","Statut","CA Estimé","Action"].map(h => (
                    <th key={h} style={{textAlign:"left", fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#718096", paddingBottom:10, borderBottom:"1px solid #f0f0f0"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activities.map((a, i) => (
                  <tr key={i} style={{borderBottom:"1px solid #f8f8f8"}}>
                    <td style={{fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#4a5568", padding:"8px 0"}}>{a.date}</td>
                    <td style={{fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#4a5568", padding:"8px 0"}}>{a.praticien}</td>
                    <td style={{fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#4a5568", padding:"8px 0"}}>{a.patient}</td>
                    <td style={{fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#4a5568", padding:"8px 0"}}>{a.type}</td>
                    <td style={{padding:"8px 0"}}><Badge statut={a.statut}/></td>
                    <td style={{fontFamily:"'Montserrat', sans-serif", fontWeight:500, fontSize:14, color:"#4a5568", padding:"8px 0"}}>{a.ca}</td>
                    <td style={{padding:"8px 0"}}>
                      <div style={{display:"flex", gap:4}}>
                        <button onClick={() => setSelectedActivity(a)} style={{
                          width:24, height:24, borderRadius:6,
                          background:"#f0f4f8", border:"none", cursor:"pointer",
                          display:"flex", alignItems:"center", justifyContent:"center", color:"#4a6b8a",
                        }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        </button>
                        <button style={{
                          width:24, height:24, borderRadius:6,
                          background:"#f0f4f8", border:"none", cursor:"pointer",
                          display:"flex", alignItems:"center", justifyContent:"center", color:"#4a6b8a",
                        }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CA Estimé par Période */}
          <div style={{background:"white", borderRadius:12, padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{fontSize:13, fontWeight:600, color:"#1a202c", marginBottom:14}}>CA Estimé par Période</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={caData}>
                <defs>
                  <linearGradient id="caGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2d5f87" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#2d5f87" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="month" tick={{fontSize:10,fill:"#a0aec0"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:10,fill:"#a0aec0"}} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`}/>
                <Tooltip contentStyle={{fontSize:11,borderRadius:8,border:"none",boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}} formatter={(v:any) => [`${v.toLocaleString()} €`,"CA"]}/>
                <Area type="monotone" dataKey="value" stroke="#2d5f87" strokeWidth={2} fill="url(#caGrad)"
                  dot={(props: any) => {
                    if (props.payload.value === 12450) return (
                      <g key="ca-peak">
                        <circle cx={props.cx} cy={props.cy} r={5} fill="#2d5f87" stroke="white" strokeWidth={2}/>
                        <rect x={props.cx-40} y={props.cy-28} width={80} height={20} rx={4} fill="#1e3a5f"/>
                        <text x={props.cx} y={props.cy-14} textAnchor="middle" fill="white" fontSize={9} fontWeight={600}>12 450 € CA Estimé</text>
                      </g>
                    );
                    return <circle key={`ca-dot-${props.index}`} cx={props.cx} cy={props.cy} r={0} fill="none"/>;
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── CHARTS ROW 3 — Dépenses + Trésorerie ── */}
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
          {/* Dépenses par période — horizontal bars */}
          <div style={{background:"white", borderRadius:12, padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
              <span style={{fontSize:13, fontWeight:600, color:"#1a202c"}}>Dépenses par période</span>
              <div style={{display:"flex", alignItems:"center", gap:5}}>
                <div style={{width:10, height:10, borderRadius:2, background:"#2d5f87"}}/>
                <span style={{fontSize:10, color:"#718096"}}>Dépenses (€)</span>
              </div>
            </div>
            <div style={{display:"flex", flexDirection:"column", gap:12}}>
              {depensesData.map((d, i) => (
                <div key={i} style={{display:"flex", alignItems:"center", gap:10}}>
                  <span style={{fontSize:11, color:"#718096", width:28, textAlign:"right"}}>{d.month}</span>
                  <div style={{flex:1, position:"relative"}}>
                    <div style={{
                      height:20, borderRadius:4,
                      background: d.month === "Avr" ? "#2d5f87" : "#b0c8de",
                      width:`${(d.value / 12000) * 100}%`,
                      minWidth:20,
                    }}/>
                    {d.month === "Avr" && (
                      <div style={{
                        position:"absolute", right:-90, top:"50%", transform:"translateY(-50%)",
                        background:"#1e3a5f", color:"white", borderRadius:6,
                        padding:"3px 8px", fontSize:10, fontWeight:600, whiteSpace:"nowrap",
                      }}>
                        Avr 2026<br/>
                        <span style={{fontWeight:400}}>Dépenses : 8 500 €</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div style={{display:"flex", gap:16, marginTop:4}}>
                {["1 000 €","4 000 €","6 000 €","8 000 €","10 000 €","12 000 €"].map(v => (
                  <span key={v} style={{fontSize:9, color:"#a0aec0"}}>{v}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Évolution trésorerie */}
          <div style={{background:"white", borderRadius:12, padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
              <span style={{fontSize:13, fontWeight:600, color:"#1a202c"}}>Évolution de la trésorerie estimée</span>
              <div style={{display:"flex", alignItems:"center", gap:5}}>
                <div style={{width:10, height:10, borderRadius:2, background:"#2d5f87"}}/>
                <span style={{fontSize:10, color:"#718096"}}>Dépenses (€)</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={tresoData}>
                <defs>
                  <linearGradient id="tresoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2d5f87" stopOpacity={0.25}/>
                    <stop offset="100%" stopColor="#2d5f87" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="month" tick={{fontSize:10,fill:"#a0aec0"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:10,fill:"#a0aec0"}} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`}/>
                <Tooltip contentStyle={{fontSize:11,borderRadius:8,border:"none",boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}} formatter={(v:any) => [`${v.toLocaleString()} €`]}/>
                <Area type="monotone" dataKey="value" stroke="#2d5f87" strokeWidth={2} fill="url(#tresoGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── FULL TABLE MODAL ── */}
      {showFullTable && (
        <div style={{
          position:"fixed", inset:0, background:"rgba(0,0,0,0.35)",
          display:"flex", alignItems:"center", justifyContent:"center", zIndex:100,
        }} onClick={() => setShowFullTable(false)}>
          <div style={{
            background:"white", borderRadius:16, width:"90vw", maxWidth:900,
            maxHeight:"90vh", overflow:"auto",
            boxShadow:"0 8px 40px rgba(0,0,0,0.18)",
          }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{
              padding:"16px 24px", borderBottom:"1px solid #f0f0f0",
              display:"flex", alignItems:"center", gap:12,
            }}>
              <button onClick={() => setShowFullTable(false)} style={{
                background:"none", border:"none", cursor:"pointer",
                color:"#4a6b8a", fontSize:13, display:"flex", alignItems:"center", gap:4,
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
                Retour
              </button>
            </div>

            <div style={{padding:"20px 24px"}}>
              <div style={{fontSize:14, fontWeight:700, color:"#1a202c", marginBottom:16}}>
                Suivi détaillé des activités
              </div>
              <table style={{width:"100%", borderCollapse:"collapse"}}>
                <thead>
                  <tr style={{borderBottom:"2px solid #f0f0f0"}}>
                    {["Date","Praticien","Patient","Type de bilan","Statut","CA Estimé","Action"].map(h => (
                      <th key={h} style={{textAlign:"left", fontSize:12, color:"#718096", fontWeight:600, paddingBottom:12}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allActivities.map((a, i) => (
                    <tr key={i} style={{borderBottom:"1px solid #f8f8f8"}}>
                      <td style={{fontSize:12, color:"#4a5568", padding:"10px 0"}}>{a.date}</td>
                      <td style={{fontSize:12, color:"#4a5568", padding:"10px 0"}}>{a.praticien}</td>
                      <td style={{fontSize:12, color:"#4a5568", padding:"10px 0"}}>{a.patient.replace("...", "calda")}</td>
                      <td style={{fontSize:12, color:"#4a5568", padding:"10px 0"}}>{a.type}</td>
                      <td style={{padding:"10px 0"}}><Badge statut={a.statut}/></td>
                      <td style={{fontSize:12, color:"#4a5568", padding:"10px 0"}}>{a.ca}</td>
                      <td style={{padding:"10px 0"}}>
                        <div style={{display:"flex", gap:4}}>
                          <button onClick={() => { setSelectedActivity(a); setShowFullTable(false); }} style={{
                            width:26, height:26, borderRadius:6, background:"#f0f4f8",
                            border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#4a6b8a",
                          }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                          </button>
                          <button style={{
                            width:26, height:26, borderRadius:6, background:"#f0f4f8",
                            border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#4a6b8a",
                          }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div style={{
                display:"flex", alignItems:"center", justifyContent:"space-between",
                marginTop:20, paddingTop:16, borderTop:"1px solid #f0f0f0",
              }}>
                <span style={{fontSize:12, color:"#718096"}}>TOTAL CA ESTIMÉ: 38 301 €</span>
                <div style={{display:"flex", alignItems:"center", gap:8}}>
                  <button onClick={() => setPage(Math.max(1, page-1))} style={{
                    padding:"4px 10px", borderRadius:6, border:"1px solid #e2e8f0",
                    background:"white", cursor:"pointer", fontSize:12, color:"#4a5568",
                  }}>‹ Précédent</button>
                  {[1,2].map(p => (
                    <button key={p} onClick={() => setPage(p)} style={{
                      width:28, height:28, borderRadius:6,
                      border: page===p ? "none" : "1px solid #e2e8f0",
                      background: page===p ? "#1e3a5f" : "white",
                      color: page===p ? "white" : "#4a5568",
                      cursor:"pointer", fontSize:12, fontWeight: page===p ? 600 : 400,
                    }}>{p}</button>
                  ))}
                  <button onClick={() => setPage(Math.min(2, page+1))} style={{
                    padding:"4px 10px", borderRadius:6, border:"1px solid #e2e8f0",
                    background:"white", cursor:"pointer", fontSize:12, color:"#4a5568",
                  }}>Suivant ›</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ACTIVITY DETAIL MODAL ── */}
      {selectedActivity && (
        <ActivityModal activity={selectedActivity} onClose={() => setSelectedActivity(null)}/>
      )}
    </div>
  );
}