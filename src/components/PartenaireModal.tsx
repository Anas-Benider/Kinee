'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

interface PartenaireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ContactPreference = 'email' | 'telephone';

interface FormData {
  prenom: string;
  nom: string;
  entreprise: string;
  secteur: string;
  email: string;
  telephone: string;
  proposition: string;
  contactPreference: ContactPreference;
}

const PartenaireModal = ({ isOpen, onClose }: PartenaireModalProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    prenom: '',
    nom: '',
    entreprise: '',
    secteur: '',
    email: '',
    telephone: '',
    proposition: '',
    contactPreference: 'email'
  });

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/partenaire-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prenom: formData.prenom,
          nom: formData.nom,
          entreprise: formData.entreprise,
          secteur: formData.secteur,
          email: formData.email,
          telephone: formData.telephone,
          proposition: formData.proposition,
          contactPreference: formData.contactPreference,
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
    setIsSubmitted(false);
    setFormData({
      prenom: '',
      nom: '',
      entreprise: '',
      secteur: '',
      email: '',
      telephone: '',
      proposition: '',
      contactPreference: 'email'
    });
    onClose();
  };

  if (!isOpen) return null;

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
            style={{ width: '519px', height: '296px', maxWidth: '95vw', borderRadius: '24px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5" style={{ height: '67px', background: '#F5F5F6', borderRadius: '24px 24px 0 0' }}>
              <h2 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572' }}>Confirmation de réception</h2>
              <button
                onClick={handleClose}
                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div style={{ height: '1px', background: '#8E9FB9' }} />
            <div className="px-5 py-6 text-center">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-green-500" />
              </div>
              <h3 style={{ fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 700, fontSize: '16px', color: '#435572', marginBottom: '8px' }}>
                Merci pour votre proposition !
              </h3>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '13px', color: '#435572', lineHeight: '1.6', textAlign: 'center' }}>
                Nous avons bien reçu vos informations.<br />
                Notre équipe va étudier votre profil et votre proposition<br />
                de valeur avec attention.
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
          style={{ width: '806px', height: '738px', maxWidth: '95vw', maxHeight: '95vh', borderRadius: '24px' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6" style={{ height: '67px', background: '#F5F5F6', borderRadius: '24px 24px 0 0' }}>
            <h2 className="text-base font-semibold text-kinee-navy">Partenaire</h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={18} className="text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div style={{ height: '1px', background: '#8E9FB9' }} />
          <div className="overflow-y-auto" style={{ padding: '32px 24px 8px 40px', maxHeight: 'calc(738px - 142px)' }}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Prénom & Nom */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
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
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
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

                {/* Entreprise & Secteur */}
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
                      Nom de l'entreprise :
                    </label>
                    <input
                      type="text"
                      value={formData.entreprise}
                      onChange={(e) => setFormData(prev => ({ ...prev, entreprise: e.target.value }))}
                      placeholder="entreprise@gmail.com"
                      style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
                      Secteur d'activité :
                    </label>
                    <input
                      type="text"
                      value={formData.secteur}
                      onChange={(e) => setFormData(prev => ({ ...prev, secteur: e.target.value }))}
                      placeholder="+33 XXX XXX XXX"
                      style={{ width: '336px', height: '46px', borderRadius: '24px', background: '#FFFFFF', border: '1px solid #8E9FB9', outline: 'none', padding: '0 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                {/* Email & Téléphone */}
                <div className="grid grid-cols-2 gap-8 mb-8" style={{ marginLeft: '0px', marginTop: '8px' }}>
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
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
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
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

                {/* Proposition de valeur */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-kinee-navy mb-2">
                    Ma proposition de valeur :
                  </label>
                  <textarea
                    value={formData.proposition}
                    onChange={(e) => setFormData(prev => ({ ...prev, proposition: e.target.value }))}
                    placeholder="Indiquez en 2 à 3 phrases comment et notre accompagnement et votre proposition peut..."
                    style={{ width: '739px', height: '86px', borderRadius: '20px', background: '#E4ECF8', border: '1px solid #E2E8F0', outline: 'none', padding: '12px 16px', fontSize: '13px', fontFamily: "'Montserrat', sans-serif", color: '#435572', resize: 'none', boxSizing: 'border-box' }}
                  />
                </div>

                {/* Contact Preference */}
                <div className="mb-6" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <span className="text-sm text-gray-600">Je souhaite être recontacté par :</span>
                  <div className="inline-flex items-center gap-6" style={{ marginLeft: '16px' }}>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={formData.contactPreference === 'email'}
                        onChange={() => setFormData(prev => ({ ...prev, contactPreference: 'email' }))}
                        style={{ width: '20px', height: '20px', accentColor: '#435572', cursor: 'pointer' }}
                      />
                      <span className="text-sm text-gray-600">Adresse e-mail</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={formData.contactPreference === 'telephone'}
                        onChange={() => setFormData(prev => ({ ...prev, contactPreference: 'telephone' }))}
                        style={{ width: '20px', height: '20px', accentColor: '#435572', cursor: 'pointer' }}
                      />
                      <span className="text-sm text-gray-600">Téléphone</span>
                    </label>
                  </div>
                </div>

              </motion.div>
          </div>
          {/* Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', borderTop: '1px solid #f3f4f6', padding: '16px 32px 24px 24px', flexShrink: 0 }}>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              style={{ width: '739px', height: '42px', background: '#182232', color: '#fff', borderRadius: '9999px', fontSize: '13px', fontWeight: 500, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {isSubmitting ? 'Envoi...' : 'Confirmer'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PartenaireModal;
