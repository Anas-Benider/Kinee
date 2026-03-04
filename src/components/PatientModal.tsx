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
    email: ''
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
      email: ''
    });
    onClose();
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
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
            <h2 className="text-xl font-semibold text-kinee-navy">Je suis patient</h2>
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
                <h3 className="text-xl font-semibold text-kinee-navy mb-2">
                  Merci, {formData.prenom || '[Prénom]'} !
                </h3>
                <p className="text-gray-600">
                  Votre demande de prise en charge a bien été transmise à l'équipe de Kinee.
                </p>
              </motion.div>
            ) : (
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
                    {/* Motifs */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-3">
                        Mes motifs de consultation :
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {consultationReasons.map((reason) => (
                          <button
                            key={reason}
                            onClick={() => handleMotifToggle(reason)}
                            className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border-2 ${
                              formData.motifs.includes(reason)
                                ? 'bg-kinee-lightblue text-white border-kinee-lightblue'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-kinee-lightblue'
                            }`}
                          >
                            {reason}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
                        Plus en détails :
                      </label>
                      <textarea
                        value={formData.details}
                        onChange={(e) => setFormData(prev => ({ ...prev, details: e.target.value }))}
                        placeholder="Indiquez les détails. Ex: Je ressens une douleur constante dans le bas du dos depuis environ deux mois surtout..."
                        className="w-full h-28 px-4 py-3 border-2 border-dashed border-gray-200 rounded-xl resize-none focus:outline-none focus:border-kinee-lightblue transition-colors text-sm text-gray-600 placeholder:text-gray-400"
                      />
                    </div>

                    {/* Pain Level */}
                    <div>
                      <label className="block text-sm font-medium text-kinee-navy mb-4">
                        Mon niveau de douleurs :
                      </label>
                      <div className="px-2">
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={formData.painLevel}
                          onChange={(e) => setFormData(prev => ({ ...prev, painLevel: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kinee-lightblue"
                        />
                        <div className="flex justify-between mt-2 text-xs text-gray-500">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                            <span
                              key={num}
                              className={`${formData.painLevel === num ? 'text-kinee-lightblue font-bold text-sm' : ''}`}
                            >
                              {num}
                            </span>
                          ))}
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
                    {/* Antécédents */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
                        Mes antécédents :
                      </label>
                      <textarea
                        value={formData.antecedents}
                        onChange={(e) => setFormData(prev => ({ ...prev, antecedents: e.target.value }))}
                        placeholder="Indiquez vos antécédents. Ex: Lumbago diagnostiqué il y a 4 mois, Hernie discale opérée en 2020"
                        className="w-full h-28 px-4 py-3 border-2 border-dashed border-gray-200 rounded-xl resize-none focus:outline-none focus:border-kinee-lightblue transition-colors text-sm text-gray-600 placeholder:text-gray-400"
                      />
                    </div>

                    {/* Traitements en cours */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
                        Mes traitements en cours :
                      </label>
                      <textarea
                        value={formData.traitements}
                        onChange={(e) => setFormData(prev => ({ ...prev, traitements: e.target.value }))}
                        placeholder="Indiquez vos traitements en cours. Ex: Je suis actuellement en traitement par anticoagulants. Je prends actuellement des anti-inflammatoires prescrits par mon médecin généraliste."
                        className="w-full h-28 px-4 py-3 border-2 border-dashed border-gray-200 rounded-xl resize-none focus:outline-none focus:border-kinee-lightblue transition-colors text-sm text-gray-600 placeholder:text-gray-400"
                      />
                    </div>

                    {/* Ordonnance Upload */}
                    <div>
                      <label className="block text-sm font-medium text-kinee-navy mb-2">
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-gray-200 rounded-full text-sm text-gray-600 hover:border-kinee-lightblue hover:text-kinee-lightblue transition-colors"
                      >
                        <Upload size={16} />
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
                      {/* Date de naissance */}
                      <div>
                        <label className="block text-sm font-medium text-kinee-navy mb-2">
                          Date de naissance
                        </label>
                        <input
                          type="date"
                          value={formData.dateNaissance}
                          onChange={(e) => setFormData(prev => ({ ...prev, dateNaissance: e.target.value }))}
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

                    {/* Email */}
                    <div className="mb-6">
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

                    {/* Info notices */}
                    <div className="space-y-2 text-xs text-gray-500">
                      <p className="flex items-start gap-2">
                        <span className="text-kinee-lightblue">ⓘ</span>
                        Vos précisions nous permettent de construire votre dossier au sein de Kinee.
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-kinee-lightblue">ⓘ</span>
                        Pour un rendez-vous dans un de nos centres, merci de passer par{' '}
                        <a href="https://doctolib.fr" target="_blank" rel="noopener noreferrer" className="text-kinee-lightblue underline">
                          Doctolib
                        </a>.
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

              {step < 3 ? (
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

export default PatientModal;
