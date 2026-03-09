'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Check, Upload } from 'lucide-react';

interface PatientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ConsultationReason =
  | 'Musculaire'
  | 'Articulaire'
  | 'Séquelles post chirurgie'
  | 'Troubles moteurs'
  | 'Difficultés respiratoires'
  | 'Autres';

interface FormData {
  // Step 1
  motifs: ConsultationReason[];
  details: string;
  painLevel: number;
  // Step 2
  antecedents: string;
  traitements: string;
  ordonnance: File | null;
  // Step 3
  prenom: string;
  nom: string;
  dateNaissance: string;
  telephone: string;
  email: string;
  consentData: boolean;
  consentTerms: boolean;
}

const consultationReasons: ConsultationReason[] = [
  'Musculaire',
  'Articulaire',
  'Séquelles post chirurgie',
  'Troubles moteurs',
  'Difficultés respiratoires',
  'Autres'
];

const PatientModal = ({ isOpen, onClose }: PatientModalProps) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    motifs: [],
    details: '',
    painLevel: 5,
    antecedents: '',
    traitements: '',
    ordonnance: null,
    prenom: '',
    nom: '',
    dateNaissance: '',
    telephone: '',
    email: '',
    consentData: false,
    consentTerms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMotifToggle = (motif: ConsultationReason) => {
    setFormData(prev => ({
      ...prev,
      motifs: prev.motifs.includes(motif)
        ? prev.motifs.filter(m => m !== motif)
        : [...prev.motifs, motif]
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, ordonnance: file }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/patient-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          motifs: formData.motifs,
          details: formData.details,
          painLevel: formData.painLevel,
          antecedents: formData.antecedents,
          traitements: formData.traitements,
          prenom: formData.prenom,
          nom: formData.nom,
          dateNaissance: formData.dateNaissance,
          telephone: formData.telephone,
          email: formData.email,
        }),
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error:', error);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormData({
      motifs: [],
      details: '',
      painLevel: 5,
      antecedents: '',
      traitements: '',
      ordonnance: null,
      prenom: '',
      nom: '',
      dateNaissance: '',
      telephone: '',
      email: '',
      consentData: false,
      consentTerms: false,
    });
    onClose();
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  if (!isOpen) return null;

  const totalSteps = 3;
  const progressPercent = (step / totalSteps) * 100;

  // Success popup (separate smaller modal)
  if (isSubmitted) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-white overflow-hidden"
            style={{ width: '519px', height: '278px', maxWidth: '95vw', borderRadius: '24px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5" style={{ height: '67px', background: '#F5F5F6', borderRadius: '24px 24px 0 0' }}>
              <h2 className="text-base font-semibold text-kinee-navy">Demande envoyée</h2>
              <button
                onClick={handleClose}
                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div className="px-5 py-6 text-center">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-green-500" />
              </div>
              <h3 className="text-base font-semibold text-kinee-navy mb-2">
                Merci, {formData.prenom || '[Prénom]'} !
              </h3>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: '13px', color: '#435572', lineHeight: '1.6', textAlign: 'center' }}>
                Votre demande de prise en charge a bien<br />été transmise à l'équipe de Kinee.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white overflow-hidden"
          style={{ width: '806px', height: '602px', maxWidth: '95vw', maxHeight: '95vh', borderRadius: '24px' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6" style={{ height: '67px', background: '#F5F5F6', borderRadius: '24px 24px 0 0' }}>
            <h2 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572' }}>Je suis patient</h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={18} className="text-gray-400" />
            </button>
          </div>

          {/* Progress bar */}
          <div style={{ height: '2px', background: '#D9D9D9', margin: '0' }}>
            <motion.div
              style={{ height: '100%', background: '#8E9FB9' }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="px-6 pt-4 pb-2 overflow-y-auto" style={{ maxHeight: 'calc(602px - 130px)' }}>
            <AnimatePresence mode="wait">
              {/* Step 1 - Motifs de consultation */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-5">
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '12px' }}>
                      Mes motifs de consultation :
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {consultationReasons.map((reason) => (
                        <button
                          key={reason}
                          onClick={() => handleMotifToggle(reason)}
                          style={{
                            width: '217px',
                            height: '45px',
                            borderRadius: '10px',
                            background: formData.motifs.includes(reason) ? '#435572' : '#FAFDFF',
                            border: `1px solid ${formData.motifs.includes(reason) ? '#435572' : '#E2E8F0'}`,
                            color: formData.motifs.includes(reason) ? '#ffffff' : '#8E9FB9',
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 500,
                            fontSize: '13px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-5">
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '8px' }}>
                      Plus en détails :
                    </label>
                    <textarea
                      value={formData.details}
                      onChange={(e) => setFormData(prev => ({ ...prev, details: e.target.value }))}
                      placeholder="Indiquez les détails. Ex: Je ressens une douleur constante dans le bas du dos depuis environ deux mois..."
                      style={{ width: '739px', height: '123px', background: '#E4ECF8', border: '1px solid #E2E8F0', borderRadius: '20px', resize: 'none', outline: 'none', padding: '12px 16px', fontSize: '13px', color: '#435572', fontFamily: "'Montserrat', sans-serif", boxSizing: 'border-box' }}
                      className=""
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '12px' }}>
                      Mon niveau de douleurs :
                    </label>
                    <div style={{ paddingLeft: '4px', paddingRight: '4px' }}>
                      {/* Numbers row on top */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        {[1,2,3,4,5,6,7,8,9,10].map((num) => (
                          <span key={num} style={{
                            width: '20px',
                            textAlign: 'center',
                            fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
                            fontSize: formData.painLevel === num ? '20px' : '14px',
                            fontWeight: 500,
                            color: formData.painLevel === num ? '#435572' : '#9aaab8',
                            transition: 'font-size 0.15s ease',
                          }}>
                            {num}
                          </span>
                        ))}
                      </div>

                      {/* Custom slider */}
                      <div style={{ position: 'relative', height: '28px', display: 'flex', alignItems: 'center' }}>
                        {/* Background track */}
                        <div style={{ position: 'absolute', left: 0, right: 0, height: '4px', background: '#E4ECF8', borderRadius: '2px' }} />
                        {/* Progress track */}
                        <div style={{
                          position: 'absolute',
                          left: 0,
                          height: '4px',
                          background: '#435572',
                          borderRadius: '2px',
                          width: `${((formData.painLevel - 1) / 9) * 100}%`,
                          transition: 'width 0.15s ease',
                        }} />
                        {/* Native input (transparent, on top for interaction) */}
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={formData.painLevel}
                          onChange={(e) => setFormData(prev => ({ ...prev, painLevel: parseInt(e.target.value) }))}
                          style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: '28px', margin: 0 }}
                        />
                        {/* Custom thumb: white ring + blue circle */}
                        <div style={{
                          position: 'absolute',
                          left: `${((formData.painLevel - 1) / 9) * 100}%`,
                          transform: 'translateX(-50%)',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: '#435572',
                          border: '3px solid #ffffff',
                          pointerEvents: 'none',
                          transition: 'left 0.15s ease',
                        }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2 - Antécédents et traitements */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-5">
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '8px' }}>
                      Mes antécédents :
                    </label>
                    <textarea
                      value={formData.antecedents}
                      onChange={(e) => setFormData(prev => ({ ...prev, antecedents: e.target.value }))}
                      placeholder="Indiquez vos antécédents. Ex: Lumbago diagnostiqué il y a 4 mois, Hernie discale opérée en 2020"
                      style={{ width: '739px', height: '123px', background: '#E4ECF8', border: '1px solid #E2E8F0', borderRadius: '20px', resize: 'none', outline: 'none', padding: '12px 16px', fontSize: '13px', color: '#435572', fontFamily: "'Montserrat', sans-serif", boxSizing: 'border-box' }}
                      className=""
                    />
                  </div>

                  <div className="mb-5">
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '8px' }}>
                      Mes traitements en cours :
                    </label>
                    <textarea
                      value={formData.traitements}
                      onChange={(e) => setFormData(prev => ({ ...prev, traitements: e.target.value }))}
                      placeholder="Indiquez vos traitements en cours. Ex: Je prends actuellement des anti-inflammatoires prescrits par mon médecin généraliste."
                      style={{ width: '739px', height: '123px', background: '#E4ECF8', border: '1px solid #E2E8F0', borderRadius: '20px', resize: 'none', outline: 'none', padding: '12px 16px', fontSize: '13px', color: '#435572', fontFamily: "'Montserrat', sans-serif", boxSizing: 'border-box' }}
                      className=""
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                      J'ai une ordonnance d'un médecin généraliste (PDF) :
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="transition-all duration-200"
                      style={{ width: '208px', height: '44px', borderRadius: '10px', border: '1.5px dashed #E2E8F0', background: '#FAFDFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, color: '#8E9FB9', fontFamily: "'Montserrat', sans-serif", cursor: 'pointer' }}
                    >
                      <Upload size={15} />
                      {formData.ordonnance ? formData.ordonnance.name : 'Sélectionner un fichier'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 - Informations personnelles */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-2 gap-8 mb-6">
                    <div>
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '6px' }}>
                        Prénom
                      </label>
                      <input
                        type="text"
                        value={formData.prenom}
                        onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                        placeholder="John"
                        style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '6px' }}>
                        Nom
                      </label>
                      <input
                        type="text"
                        value={formData.nom}
                        onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                        placeholder="Dupont"
                        style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 mb-6">
                    <div>
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '6px' }}>
                        Date de naissance
                      </label>
                      <input
                        type="date"
                        value={formData.dateNaissance}
                        onChange={(e) => setFormData(prev => ({ ...prev, dateNaissance: e.target.value }))}
                        style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '6px' }}>
                        Numéro de téléphone
                      </label>
                      <input
                        type="tel"
                        value={formData.telephone}
                        onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                        placeholder="+33 XXX XXX XXX"
                        style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>

                  <div className="mb-10">
                    <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.875rem', color: '#435572', marginBottom: '6px' }}>
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="johndupont@gmail.com"
                      style={{ width: '739px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                    />
                  </div>

                  <div className="space-y-2">
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                        <circle cx="8" cy="8" r="7.5" stroke="#8F9FB9"/>
                        <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8F9FB9">i</text>
                      </svg>
                      <p style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 400, fontSize: '14px', color: '#8F9FB9', lineHeight: '1.6', margin: 0 }}>
                        Vos précisions nous permettent de construire votre dossier au sein de Kinee.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                        <circle cx="8" cy="8" r="7.5" stroke="#8F9FB9"/>
                        <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8F9FB9">i</text>
                      </svg>
                      <p style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 400, fontSize: '14px', color: '#8F9FB9', lineHeight: '1.6', margin: 0 }}>
                        Pour un rendez-vous dans un de nos centres, merci de passer par{' '}
                        <a href="https://doctolib.fr" target="_blank" rel="noopener noreferrer" style={{ color: '#435572', textDecoration: 'underline' }}>Doctolib</a>.
                      </p>
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer" style={{ display: 'none' }}>
                      <input
                        type="checkbox"
                        checked={formData.consentData}
                        onChange={(e) => setFormData(prev => ({ ...prev, consentData: e.target.checked }))}
                        className="mt-0.5 w-4 h-4 rounded accent-kinee-lightblue cursor-pointer"
                      />
                      <span className="text-xs text-gray-500 leading-relaxed">
                        Vous nous autorisez à utiliser vos données personnelles dans le but de vous contacter au sein de Kinee.
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer" style={{ display: 'none' }}>
                      <input
                        type="checkbox"
                        checked={formData.consentTerms}
                        onChange={(e) => setFormData(prev => ({ ...prev, consentTerms: e.target.checked }))}
                        className="mt-0.5 w-4 h-4 rounded accent-kinee-lightblue cursor-pointer"
                      />
                      <span className="text-xs text-gray-500 leading-relaxed">
                        Pour en savoir plus sur nos conditions, cliquez ici pour lire nos{' '}
                        <a href="#" className="text-kinee-lightblue underline">Mentions légales</a>.
                      </span>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f3f4f6', padding: step === 3 ? '80px 32px 50px 24px' : '16px 32px 24px 24px', minHeight: '74px', flexShrink: 0 }}>
            {step > 1 ? (
              <button
                onClick={prevStep}
                style={{ width: '263px', height: '42px', background: '#ffffff', color: '#182232', border: '1px solid #182232', borderRadius: '9999px', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '13px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <ChevronLeft size={15} />
                Précédent
              </button>
            ) : (
              <div style={{ width: '263px' }} />
            )}

            {step < 3 ? (
              <button
                onClick={nextStep}
                style={{ width: '263px', height: '42px', background: '#182232', color: '#fff', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 500, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                Suivant
                <ChevronRight size={15} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{ width: '263px', height: '42px', background: '#182232', color: '#fff', borderRadius: '9999px', fontSize: '13px', fontWeight: 500, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', opacity: 1 }}
              >
                {isSubmitting ? 'Envoi...' : 'Confirmer'}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PatientModal;
