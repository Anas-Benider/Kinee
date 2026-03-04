"use client";
import { useState, useRef, useEffect, ChangeEvent, KeyboardEvent, ReactNode } from "react";

// ─── TYPES ───────────────────────────────────────────────────────────────────
interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  rightIcon?: ReactNode;
  error?: string;
}

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  className?: string;
}

interface EyeIconProps {
  show: boolean;
  onClick: () => void;
}

interface LoginScreenProps {
  onForgot: () => void;
  onSuccess: () => void;
}

interface ForgotScreenProps {
  onBack: () => void;
  onNext: (email: string) => void;
}

interface OtpScreenProps {
  email: string;
  onNext: () => void;
}

interface NewPasswordScreenProps {
  onNext: () => void;
}

interface SuccessScreenProps {
  onLogin: () => void;
}

interface LoginErrors {
  email?: string;
  password?: string;
}

interface PasswordErrors {
  pwd?: string;
  confirm?: string;
}

// ─── LOGO ────────────────────────────────────────────────────────────────────
function KineeLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const scale = size === "sm" ? 0.55 : size === "lg" ? 1.2 : 0.85;
  const w = Math.round(220 * scale);
  const h = Math.round(100 * scale);
  return (
    <svg width={w} height={h} viewBox="0 0 220 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dots column */}
      <circle cx="18" cy="12" r="11"  fill="#4a6b8a"/>
      <circle cx="10" cy="34" r="8"   fill="#4a6b8a"/>
      <circle cx="6"  cy="52" r="5.5" fill="#4a6b8a"/>
      <circle cx="4"  cy="66" r="3.5" fill="#4a6b8a"/>
      {/* kinee text */}
      <text x="36" y="68"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="52"
        fontWeight="700"
        letterSpacing="-1"
        fill="#4a6b8a">kinee</text>
      {/* subtitle */}
      <text x="37" y="86"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        letterSpacing="0.5"
        fill="#4a6b8a">centres de kinésithérapie</text>
    </svg>
  );
}

// ─── INPUT ───────────────────────────────────────────────────────────────────
function Input({ label, type = "text", placeholder, value, onChange, required, rightIcon, error }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-[#2d3748]">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full px-4 py-3 rounded-xl border text-[#1a202c] placeholder-[#a0aec0] text-sm outline-none transition-all duration-200
            ${error ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-[#e2e8f0] bg-white focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10"}`}
        />
        {rightIcon && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightIcon}</div>}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── BUTTON ──────────────────────────────────────────────────────────────────
function Button({ children, onClick, loading, disabled, variant = "primary", className = "" }: ButtonProps) {
  const base = "w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2";
  const variants: Record<string, string> = {
    primary: "bg-[#1e3a5f] text-white hover:bg-[#16304f] active:scale-[0.98] shadow-md shadow-[#1e3a5f]/20",
    ghost: "bg-transparent text-[#1e3a5f] hover:underline",
  };
  return (
    <button onClick={onClick} disabled={disabled || loading}
      className={`${base} ${variants[variant || "primary"]} ${disabled || loading ? "opacity-60 cursor-not-allowed" : ""} ${className}`}>
      {loading ? (
        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8"/>
        </svg>
      ) : children}
    </button>
  );
}

// ─── EYE ICON ────────────────────────────────────────────────────────────────
function EyeIcon({ show, onClick }: EyeIconProps) {
  return (
    <button type="button" onClick={onClick} className="text-[#a0aec0] hover:text-[#1e3a5f] transition-colors">
      {show ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
          <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
          <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      )}
    </button>
  );
}

// ─── SCREEN 1 : LOGIN ────────────────────────────────────────────────────────
function LoginScreen({ onForgot, onSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  const validate = (): LoginErrors => {
    const e: LoginErrors = {};
    if (!email) e.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Format d'email invalide";
    if (!password) e.password = "Le mot de passe est requis";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white overflow-hidden relative">
      {/* LEFT — image section */}
      <div className="hidden md:flex w-[45%] relative">
        {/* Blue background */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #1e3a5f 0%, #3d5a7a 50%, #7a9cb8 100%)',
          }} 
        />
        
        {/* Text overlay */}
        <div className="absolute top-7 left-8 z-20">
          <span className="text-white font-medium text-lg tracking-wide">
            Par les kinés, pour les patients.
          </span>
        </div>
        
        {/* Image - centered in the blue frame, can overflow to white area */}
        <img 
          src="/images/9b73cf06976fb85fba93b31f601a1ded85bf94d2.png" 
          alt="Kinésithérapeutes professionnels"
          className="absolute top-[55%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[170%] max-w-none h-auto z-10"
          style={{ imageRendering: 'auto' }}
        />
      </div>
      
      {/* White curved overlay - creates the circle effect */}
      <div 
        className="absolute top-0 bottom-0 w-[60%] right-0 bg-white z-[5]"
        style={{
          borderRadius: '50% 0 0 50% / 50% 0 0 50%',
          left: '30%'
        }}
      />

      {/* RIGHT — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 z-[15] relative">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[#1e3a5f] mb-2" style={{fontFamily:"Georgia,serif"}}>
              Bienvenue sur Kinee
            </h1>
            <p className="text-[#718096] text-sm leading-relaxed">
              Connectez-vous pour accéder à votre espace patient et gérer<br/>
              vos rendez-vous, bilans et documents en toute simplicité.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Input label="Email" type="email" placeholder="johndoe@gmail.com"
              value={email} onChange={e => { setEmail(e.target.value); setErrors({}); }}
              error={errors.email}/>
            <Input label="Mot de passe" type={showPwd ? "text" : "password"}
              placeholder="••••••••••••••"
              value={password} onChange={e => { setPassword(e.target.value); setErrors({}); }}
              error={errors.password}
              rightIcon={<EyeIcon show={showPwd} onClick={() => setShowPwd(!showPwd)}/>}/>
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={handleSubmit} loading={loading}>Se connecter</Button>
            <button onClick={onForgot} className="text-center text-sm text-[#1e3a5f] hover:underline font-medium">
              Mot de passe oublié ?
            </button>
          </div>

          <div className="flex justify-center pt-8">
            <KineeLogo size="md"/>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 2 : FORGOT PASSWORD ──────────────────────────────────────────────
function ForgotScreen({ onBack, onNext }: ForgotScreenProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email) { setError("L'email est requis"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Format d'email invalide"); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onNext(email); }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        <KineeLogo size="md"/>

        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-[#1a202c]">Réinitialisez votre mot de passe</h1>
          <p className="text-[#718096] text-sm leading-relaxed">
            Saisissez votre adresse e-mail et nous vous enverrons<br/>
            les instructions pour réinitialiser votre mot de passe.
          </p>
        </div>

        <div className="w-full flex flex-col gap-4">
          <Input label="Entrez votre Email" placeholder="Saisissez votre e-mail enregistré"
            value={email} onChange={e => { setEmail(e.target.value); setError(""); }}
            error={error}/>
          <Button onClick={handleSubmit} loading={loading}>Envoyer</Button>
        </div>

        <button onClick={onBack} className="text-sm text-[#718096] hover:text-[#1e3a5f] transition-colors flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Retour à la connexion
        </button>
      </div>
    </div>
  );
}

// ─── SCREEN 3 : OTP ──────────────────────────────────────────────────────────
function OtpScreen({ email, onNext }: OtpScreenProps) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    setError("");
    if (val && i < 3) refs[i + 1].current?.focus();
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs[i - 1].current?.focus();
  };

  const handleSubmit = () => {
    if (otp.some(d => !d)) { setError("Veuillez saisir les 4 chiffres"); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onNext(); }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        <KineeLogo size="md"/>

        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-[#1a202c]">Vérification OTP</h1>
          <p className="text-[#718096] text-sm leading-relaxed">
            Nous avons envoyé un code de vérification à l'adresse e-mail :<br/>
            <span className="font-semibold text-[#1a202c]">{email || "johndoe@gmail.com"}</span>
          </p>
        </div>

        <div className="flex gap-3">
          {otp.map((d, i) => (
            <input key={i} ref={refs[i]}
              type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className={`w-14 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all duration-200
                ${d ? "border-[#1e3a5f] text-[#1e3a5f] bg-[#f0f4f8]"
                    : "border-[#e2e8f0] text-[#1a202c]"}
                focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/10`}/>
          ))}
        </div>
        {error && <p className="text-xs text-red-500 -mt-4">{error}</p>}

        <div className="w-full">
          <Button onClick={handleSubmit} loading={loading}>Soumettre</Button>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 4 : NEW PASSWORD ─────────────────────────────────────────────────
function NewPasswordScreen({ onNext }: NewPasswordScreenProps) {
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<PasswordErrors>({});

  const validate = (): PasswordErrors => {
    const e: PasswordErrors = {};
    if (!pwd) e.pwd = "Le mot de passe est requis";
    else if (pwd.length < 8) e.pwd = "Minimum 8 caractères";
    else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(pwd)) e.pwd = "Doit contenir lettres et chiffres";
    if (!confirm) e.confirm = "Veuillez confirmer le mot de passe";
    else if (pwd !== confirm) e.confirm = "Les mots de passe ne correspondent pas";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onNext(); }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        <KineeLogo size="md"/>

        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-[#1a202c]">Mettez à jour votre mot de passe</h1>
          <p className="text-[#718096] text-sm leading-relaxed">
            Définissez votre nouveau mot de passe d'au moins<br/>
            8 caractères, en combinant lettres et chiffres.
          </p>
        </div>

        <div className="w-full flex flex-col gap-4">
          <Input label="Nouveau mot de passe" required
            type={showPwd ? "text" : "password"} placeholder="••••••••••••••••••"
            value={pwd} onChange={e => { setPwd(e.target.value); setErrors({}); }}
            error={errors.pwd}
            rightIcon={<EyeIcon show={showPwd} onClick={() => setShowPwd(!showPwd)}/>}/>
          <Input label="Confirmer le nouveau mot de passe" required
            type={showConfirm ? "text" : "password"} placeholder="••••••••••••••••••"
            value={confirm} onChange={e => { setConfirm(e.target.value); setErrors({}); }}
            error={errors.confirm}
            rightIcon={<EyeIcon show={showConfirm} onClick={() => setShowConfirm(!showConfirm)}/>}/>
          <Button onClick={handleSubmit} loading={loading}>Confirmer</Button>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 5 : SUCCESS ──────────────────────────────────────────────────────
function SuccessScreen({ onLogin }: SuccessScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#1e3a5f] flex items-center justify-center shadow-lg shadow-[#1e3a5f]/30">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-[#1a202c]">
            Vous avez réussi à changer votre<br/>mot de passe
          </h1>
          <p className="text-[#718096] text-sm">
            N'oubliez jamais le mot de passe de votre compte Kinee !
          </p>
        </div>

        <div className="w-full">
          <Button onClick={onLogin}>Retour à la connexion</Button>
        </div>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
type ScreenType = "login" | "forgot" | "otp" | "newpwd" | "success";

export default function KineeAuth() {
  const [screen, setScreen] = useState<ScreenType>("login");
  const [userEmail, setUserEmail] = useState("");

  // Fade transition
  const [visible, setVisible] = useState(true);
  const navigate = (next: ScreenType) => {
    setVisible(false);
    setTimeout(() => { setScreen(next); setVisible(true); }, 200);
  };

  return (
    <div style={{opacity: visible ? 1 : 0, transition:"opacity 0.2s ease"}}>
      {screen === "login"   && <LoginScreen onForgot={()=>navigate("forgot")} onSuccess={()=>navigate("login")}/>}
      {screen === "forgot"  && <ForgotScreen onBack={()=>navigate("login")} onNext={email=>{setUserEmail(email);navigate("otp");}}/>}
      {screen === "otp"     && <OtpScreen email={userEmail} onNext={()=>navigate("newpwd")}/>}
      {screen === "newpwd"  && <NewPasswordScreen onNext={()=>navigate("success")}/>}
      {screen === "success" && <SuccessScreen onLogin={()=>navigate("login")}/>}
    </div>
  );
}