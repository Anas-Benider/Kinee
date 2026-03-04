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

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error('Error submitting form');
      }
    } catch (error) {
      console.error('Error:', error);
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
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-kinee-navy">
              {isSubmitted ? 'Candidature transmise' : 'Je suis praticien'}
            </h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            {isSubmitted ? (
              // Success State
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-kinee-navy mb-3">
                  Merci pour votre intérêt, {formData.prenom || '[Prénom]'} !
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Notre équipe de recrutement va consulter vos informations<br />
                  et votre parcours sous 48h à 72h.
                </p>
              </motion.div>
            ) : (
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
                      <label className="block text-sm font-medium text-kinee-navy mb-3">
                        Je suis à la recherche :
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {(['Un poste salarié', 'Un poste de remplacement'] as JobType[]).map((type) => (
                          <button
                            key={type}
                            onClick={() => setFormData(prev => ({ ...prev, jobType: type }))}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border-2 ${
                              formData.jobType === type
                                ? 'bg-kinee-lightblue text-white border-kinee-lightblue'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-kinee-lightblue'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Profession */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-3">
                        Je suis :
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {(['Kinésithérapeute', 'Enseignant APA', 'Autre'] as ProfessionType[]).map((prof) => (
                          <button
                            key={prof}
                            onClick={() => setFormData(prev => ({ ...prev, profession: prof }))}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border-2 ${
                              formData.profession === prof
                                ? 'bg-kinee-lightblue text-white border-kinee-lightblue'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-kinee-lightblue'
                            }`}
                          >
                            {prof}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Experience Years */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-4">
                        J'ai obtenu mon diplôme depuis :
                      </label>
                      <div className="px-2">
                        <input
                          type="range"
                          min="2"
                          max="15"
                          value={formData.experienceYears}
                          onChange={(e) => setFormData(prev => ({ ...prev, experienceYears: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kinee-lightblue"
                        />
                        <div className="flex justify-between mt-2 text-xs text-gray-500">
                          {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, '15+'].map((num, index) => (
                            <span
                              key={index}
                              className={`${
                                (num === '15+' ? 15 : num) === formData.experienceYears || 
                                (formData.experienceYears >= 15 && num === '15+')
                                  ? 'text-kinee-lightblue font-bold text-sm' 
                                  : ''
                              }`}
                            >
                              {num}
                            </span>
                          ))}
                        </div>
                        <p className="text-center text-xs text-gray-400 mt-1">Ans</p>
                      </div>
                    </div>

                    {/* About Me */}
                    <div>
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
                        Je souhaite en dire plus sur moi :
                      </label>
                      <textarea
                        value={formData.aboutMe}
                        onChange={(e) => setFormData(prev => ({ ...prev, aboutMe: e.target.value }))}
                        placeholder="Indiquez vos informations..."
                        className="w-full h-28 px-4 py-3 border-2 border-gray-200 rounded-xl resize-none focus:outline-none focus:border-kinee-lightblue transition-colors text-sm text-gray-600 placeholder:text-gray-400"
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
                        <label className="block text-sm font-medium text-kinee-navy mb-2">
                          Prénom :
                        </label>
                        <input
                          type="text"
                          value={formData.prenom}
                          onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                          placeholder="John"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
                        />
                      </div>

                      {/* Nom */}
                      <div>
                        <label className="block text-sm font-medium text-kinee-navy mb-2">
                          Nom :
                        </label>
                        <input
                          type="text"
                          value={formData.nom}
                          onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                          placeholder="Dupont"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-kinee-navy mb-2">
                          Adresse e-mail :
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="johndupont@gmail.com"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
                        />
                      </div>

                      {/* Téléphone */}
                      <div>
                        <label className="block text-sm font-medium text-kinee-navy mb-2">
                          Numéro de téléphone :
                        </label>
                        <input
                          type="tel"
                          value={formData.telephone}
                          onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                          placeholder="+33 XXX XXX XXX"
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
                        />
                      </div>
                    </div>

                    {/* CV Upload */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-gray-200 rounded-full text-sm text-gray-600 hover:border-kinee-lightblue hover:text-kinee-lightblue transition-colors"
                      >
                        <Upload size={16} />
                        {formData.cv ? formData.cv.name : 'Sélectionner un fichier'}
                      </button>
                    </div>

                    {/* Info notices */}
                    <div className="space-y-2 text-xs text-gray-500">
                      <p className="flex items-start gap-2">
                        <span className="text-kinee-lightblue">ⓘ</span>
                        Nous respectons votre vie privée : vos données sont en de bonnes mains.
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-kinee-lightblue">ⓘ</span>
                        On reviendra vers vous plus vite qu'un battement de cœur !
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          {/* Footer */}
          {!isSubmitted && (
            <div className="flex items-center justify-between p-6 border-t border-gray-100">
              {step > 1 ? (
                <button
                  onClick={prevStep}
                  className="inline-flex items-center gap-2 px-6 py-2.5 border-2 border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:border-kinee-lightblue hover:text-kinee-lightblue transition-colors"
                >
                  <ChevronLeft size={16} />
                  Précédent
                </button>
              ) : (
                <div />
              )}

              {step < 2 ? (
                <button
                  onClick={nextStep}
                  className="inline-flex items-center gap-2 px-8 py-2.5 bg-kinee-navy text-white rounded-full text-sm font-medium hover:bg-kinee-blue transition-colors"
                >
                  Suivant
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-8 py-2.5 bg-kinee-navy text-white rounded-full text-sm font-medium hover:bg-kinee-blue transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Envoi...' : 'Confirmer'}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PraticienModal;
