'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Check, Upload } from 'lucide-react';

interface PraticienModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type JobType = 'Un poste salarié' | 'Un poste de remplacement';
type ProfessionType = 'Kinésithérapeute' | 'Enseignant APA' | 'Autre';

interface FormData {
  // Step 1
  jobType: JobType | null;
  profession: ProfessionType | null;
  experienceYears: number;
  aboutMe: string;
  // Step 2
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  cv: File | null;
}

const PraticienModal = ({ isOpen, onClose }: PraticienModalProps) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    jobType: null,
    profession: null,
    experienceYears: 5,
    aboutMe: '',
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    cv: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, cv: file }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/praticien-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobType: formData.jobType,
          profession: formData.profession,
          experienceYears: formData.experienceYears,
          aboutMe: formData.aboutMe,
          prenom: formData.prenom,
          nom: formData.nom,
          email: formData.email,
          telephone: formData.telephone,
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
      jobType: null,
      profession: null,
      experienceYears: 5,
      aboutMe: '',
      prenom: '',
      nom: '',
      email: '',
      telephone: '',
      cv: null
    });
    onClose();
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 2));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  if (!isOpen) return null;

  const totalSteps = 2;
  const progressPercent = (step / totalSteps) * 100;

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
              <h2 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572' }}>Candidature transmise</h2>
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
              <h3 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572', marginBottom: '8px' }}>
                Merci, {formData.prenom || '[Prénom]'} !
              </h3>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: '13px', color: '#435572', lineHeight: '1.6', textAlign: 'center' }}>
                Notre équipe de recrutement va consulter vos informations<br />et votre parcours sous 48h à 72h.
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
          style={{ width: '806px', height: step === 2 ? '549px' : '647px', maxWidth: '95vw', maxHeight: '95vh', borderRadius: '24px' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6" style={{ height: '67px', background: '#F5F5F6', borderRadius: '24px 24px 0 0' }}>
            <h2 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572' }}>Je suis praticien</h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={18} className="text-gray-400" />
            </button>
          </div>

          {/* Progress bar */}
          <div style={{ height: '2px', background: '#D9D9D9' }}>
            <motion.div
              style={{ height: '100%', background: '#8E9FB9' }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="px-6 pt-4 pb-2 overflow-y-auto" style={{ maxHeight: step === 2 ? 'calc(549px - 140px)' : 'calc(647px - 140px)' }}>
            <AnimatePresence mode="wait">
                {/* Step 1 - Profil professionnel */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Job Type */}
                    <div className="mb-6">
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '12px' }}>
                        Je suis à la recherche :
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {(['Un poste salarié', 'Un poste de remplacement'] as JobType[]).map((type) => (
                          <button
                            key={type}
                            onClick={() => setFormData(prev => ({ ...prev, jobType: type }))}
                            style={{ width: '217px', height: '45px', borderRadius: '10px', background: formData.jobType === type ? '#8E9FB9' : '#FAFDFF', border: `1px solid ${formData.jobType === type ? '#8E9FB9' : '#E2E8F0'}`, color: formData.jobType === type ? '#ffffff' : '#8E9FB9', fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s ease' }}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Profession */}
                    <div className="mb-6">
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '12px' }}>
                        Je suis :
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {(['Kinésithérapeute', 'Enseignant APA', 'Autre'] as ProfessionType[]).map((prof) => (
                          <button
                            key={prof}
                            onClick={() => setFormData(prev => ({ ...prev, profession: prof }))}
                            style={{ width: '217px', height: '45px', borderRadius: '10px', background: formData.profession === prof ? '#8E9FB9' : '#FAFDFF', border: `1px solid ${formData.profession === prof ? '#8E9FB9' : '#E2E8F0'}`, color: formData.profession === prof ? '#ffffff' : '#8E9FB9', fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s ease' }}
                          >
                            {prof}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Experience Years */}
                    <div className="mb-6">
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '16px' }}>
                        J'ai obtenu mon diplôme depuis :
                      </label>
                      <div style={{ paddingLeft: '4px', paddingRight: '4px' }}>
                        {/* Numbers on top */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, '15+'].map((num, index) => {
                            const isActive = (num === '15+' ? 15 : num) === formData.experienceYears || (formData.experienceYears >= 15 && num === '15+');
                            return (
                              <span key={index} style={{
                                fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
                                fontWeight: 500,
                                fontSize: isActive ? '20px' : '14px',
                                color: isActive ? '#435572' : '#9aaab8',
                                transition: 'font-size 0.15s ease',
                                textAlign: 'center',
                              }}>
                                {num}
                              </span>
                            );
                          })}
                        </div>

                        {/* Custom slider */}
                        <div style={{ position: 'relative', height: '28px', display: 'flex', alignItems: 'center' }}>
                          {/* Background track */}
                          <div style={{ position: 'absolute', left: 0, right: 0, height: '4px', background: '#E4ECF8', borderRadius: '2px' }} />
                          {/* Progress track */}
                          <div style={{
                            position: 'absolute', left: 0, height: '4px', background: '#435572', borderRadius: '2px',
                            width: `${((formData.experienceYears - 2) / (15 - 2)) * 100}%`,
                            transition: 'width 0.15s ease',
                          }} />
                          {/* Native input */}
                          <input
                            type="range"
                            min="2"
                            max="15"
                            value={formData.experienceYears}
                            onChange={(e) => setFormData(prev => ({ ...prev, experienceYears: parseInt(e.target.value) }))}
                            style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: '28px', margin: 0 }}
                          />
                          {/* "Ans" thumb */}
                          <div style={{
                            position: 'absolute',
                            left: `${((formData.experienceYears - 2) / (15 - 2)) * 100}%`,
                            transform: 'translateX(-50%)',
                            width: '35px',
                            height: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#F1F5F9',
                            borderRadius: '10px',
                            pointerEvents: 'none',
                            transition: 'left 0.15s ease',
                          }}>
                            <span style={{ fontSize: '8px', color: '#435572', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, lineHeight: 1 }}>Ans</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* About Me */}
                    <div>
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                        Je souhaite en dire plus sur moi :
                      </label>
                      <textarea
                        value={formData.aboutMe}
                        onChange={(e) => setFormData(prev => ({ ...prev, aboutMe: e.target.value }))}
                        placeholder="Indiquez vos informations..."
                        style={{ width: '739px', height: '86px', background: '#E4ECF8', border: '1px solid #E2E8F0', borderRadius: '20px', resize: 'none', outline: 'none', padding: '12px 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2 - Informations personnelles */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {/* Prénom */}
                      <div>
                        <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                          Prénom :
                        </label>
                        <input
                          type="text"
                          value={formData.prenom}
                          onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                          placeholder="John"
                          style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                        />
                      </div>

                      {/* Nom */}
                      <div>
                        <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                          Nom :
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

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {/* Email */}
                      <div>
                        <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                          Adresse e-mail :
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="johndupont@gmail.com"
                          style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                        />
                      </div>

                      {/* Téléphone */}
                      <div>
                        <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                          Numéro de téléphone :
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

                    {/* CV Upload */}
                    <div className="mb-6">
                      <label style={{ display: 'block', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#435572', marginBottom: '8px' }}>
                        J'ai un CV actualisé :
                      </label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="transition-all duration-200"
                        style={{ width: '208px', height: '44px', borderRadius: '10px', border: '1.5px dashed #E2E8F0', background: '#FAFDFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, color: '#8E9FB9', fontFamily: "'Montserrat', sans-serif", cursor: 'pointer' }}
                      >
                        <Upload size={16} />
                        {formData.cv ? formData.cv.name : 'Sélectionner un fichier'}
                      </button>
                    </div>

                    {/* Info notices */}
                    <div className="space-y-2">
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                          <circle cx="8" cy="8" r="7.5" stroke="#8F9FB9"/>
                          <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8F9FB9">i</text>
                        </svg>
                        <p style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#8F9FB9', margin: 0, lineHeight: '1.6' }}>
                          Nous respectons votre vie privée : vos données sont en de bonnes mains.
                        </p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
                          <circle cx="8" cy="8" r="7.5" stroke="#8F9FB9"/>
                          <text x="8" y="12" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#8F9FB9">i</text>
                        </svg>
                        <p style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 500, fontSize: '14px', color: '#8F9FB9', margin: 0, lineHeight: '1.6' }}>
                          On reviendra vers vous plus vite qu'un battement de cœur !
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f3f4f6', padding: step === 2 ? '40px 32px 32px 24px' : '16px 32px 24px 24px', minHeight: '74px', flexShrink: 0 }}>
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

            {step < 2 ? (
              <button
                onClick={nextStep}
                style={{ width: '263px', height: '42px', background: '#182232', color: '#fff', borderRadius: '9999px', fontSize: '13px', fontWeight: 500, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                Suivant
                <ChevronRight size={15} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{ width: '263px', height: '42px', background: '#182232', color: '#fff', borderRadius: '9999px', fontSize: '13px', fontWeight: 500, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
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

export default PraticienModal;
