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
              {isSubmitted ? 'Confirmation de réception' : 'Partenaire'}
            </h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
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
                  Merci pour votre proposition !
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Nous avons bien reçu vos informations.<br />
                  Notre équipe va étudier votre profil et votre proposition de valeur avec attention.
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Prénom & Nom */}
                <div className="grid grid-cols-2 gap-4 mb-4">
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

                {/* Entreprise & Secteur */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-kinee-navy mb-2">
                      Nom de l'entreprise :
                    </label>
                    <input
                      type="text"
                      value={formData.entreprise}
                      onChange={(e) => setFormData(prev => ({ ...prev, entreprise: e.target.value }))}
                      placeholder="entreprise@gmail.com"
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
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
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-kinee-lightblue transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Email & Téléphone */}
                <div className="grid grid-cols-2 gap-4 mb-4">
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

                {/* Proposition de valeur */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-kinee-navy mb-2">
                    Ma proposition de valeur :
                  </label>
                  <textarea
                    value={formData.proposition}
                    onChange={(e) => setFormData(prev => ({ ...prev, proposition: e.target.value }))}
                    placeholder="Indiquez en 2 à 3 phrases comment et notre accompagnement et votre proposition peut..."
                    className="w-full h-24 px-4 py-3 border-2 border-gray-200 rounded-xl resize-none focus:outline-none focus:border-kinee-lightblue transition-colors text-sm text-gray-600 placeholder:text-gray-400"
                  />
                </div>

                {/* Contact Preference */}
                <div className="mb-6">
                  <span className="text-sm text-gray-600 mr-4">Je souhaite être recontacté par :</span>
                  <div className="inline-flex items-center gap-6 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={formData.contactPreference === 'email'}
                        onChange={() => setFormData(prev => ({ ...prev, contactPreference: 'email' }))}
                        className="w-4 h-4 text-kinee-lightblue accent-kinee-lightblue"
                      />
                      <span className="text-sm text-gray-600">Adresse e-mail</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={formData.contactPreference === 'telephone'}
                        onChange={() => setFormData(prev => ({ ...prev, contactPreference: 'telephone' }))}
                        className="w-4 h-4 text-kinee-lightblue accent-kinee-lightblue"
                      />
                      <span className="text-sm text-gray-600">Téléphone</span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full py-3 bg-kinee-navy text-white rounded-full text-sm font-medium hover:bg-kinee-blue transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Envoi...' : 'Confirmer'}
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PartenaireModal;
