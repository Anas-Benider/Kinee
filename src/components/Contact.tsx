"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Accessibility,
  Globe,
  Bus,
  Train,
  ExternalLink,
} from "lucide-react";

interface Location {
  id: string;
  city: string;
  addresses: {
    main: string;
    note: string;
  }[];
  phone: string;
  hours: string;
  accessibility: string;
  languages: string[];
  transport: string[];
  googleMaps: string;
  appleMaps: string;
}

const locations: Location[] = [
  {
    id: "nice",
    city: "Nice",
    addresses: [
      {
        main: "34 Boulevard Paul Montel, 06200 Nice",
        note: "Entrée accessible",
      },
      { main: "36 Boulevard Paul Montel, 06200 Nice", note: "Rez-de-chaussée" },
    ],
    phone: "+33 4 83 66 03 03",
    hours: "08h00 - 19h30",
    accessibility: "Entrée accessible, Rez-de-chaussée",
    languages: [
      "Anglais",
      "Espagnol",
      "Français",
      "Polonais",
      "Portugais",
      "Roumain",
    ],
    transport: [
      "Bus - Les terrasses - ligne 11",
      "Bus - Normandie - ligne 09",
      "Tramway - Paul Montel - les Moulins - ligne 2",
    ],
    googleMaps: "https://maps.google.com/?q=34+Boulevard+Paul+Montel+Nice",
    appleMaps: "https://maps.apple.com/?q=34+Boulevard+Paul+Montel+Nice",
  },
  {
    id: "carros",
    city: "Carros",
    addresses: [
      {
        main: "Quartier Saint-Pierre, 1038 Route des Plans, 06510 Carros",
        note: "Entrée accessible, Rez-de-chaussée",
      },
    ],
    phone: "+33 4 92 13 20 62",
    hours: "08h00 - 19h30",
    accessibility: "Entrée accessible, Rez-de-chaussée",
    languages: ["Français"],
    transport: [],
    googleMaps: "https://maps.google.com/?q=1038+Route+des+Plans+Carros",
    appleMaps: "https://maps.apple.com/?q=1038+Route+des+Plans+Carros",
  },
];

const Contact = () => {
  const [activeLocation, setActiveLocation] = useState<string>("nice");

  const currentLocation =
    locations.find((loc) => loc.id === activeLocation) || locations[0];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold text-[rgb(var(--foreground-rgb))]">
            Nous retrouver
          </h2>
          <p className="mx-auto max-w-[42rem] text-[1.125rem] text-[#4b5563]">
            Retrouvez nos centres de kinésithérapie à Nice et Carros
          </p>
        </motion.div>

        {/* Location Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-kinee-gray rounded-full p-1">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => setActiveLocation(location.id)}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeLocation === location.id
                    ? "bg-kinee-blue text-white shadow-md"
                    : "text-kinee-navy hover:bg-white/50"
                }`}
              >
                {location.city}
              </button>
            ))}
          </div>
        </div>

        {/* Location Details */}
        <motion.div
          key={currentLocation.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Left - Map placeholder */}
          <div className="bg-kinee-gray rounded-2xl overflow-hidden h-[400px] md:h-auto relative">
            <div className="absolute inset-0 bg-gradient-to-br from-kinee-lightblue/20 to-kinee-blue/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-kinee-blue mx-auto mb-4" />
                <p className="text-kinee-navy font-medium">Carte interactive</p>
                <p className="text-gray-500 text-sm">{currentLocation.city}</p>

                {/* Map buttons */}
                <div className="flex gap-4 mt-6 justify-center">
                  <a
                    href={currentLocation.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-kinee-navy hover:shadow-md transition-all"
                  >
                    Google Maps
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={currentLocation.appleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-kinee-navy hover:shadow-md transition-all"
                  >
                    Apple Plan
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Details */}
          <div className="space-y-6">
            {/* Addresses */}
            <div className="bg-kinee-gray rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-kinee-blue/10 rounded-full flex items-center justify-center">
                  <MapPin size={20} className="text-kinee-blue" />
                </div>
                <h3 className="font-bold text-kinee-navy">Nos adresses</h3>
              </div>
              <div className="space-y-3">
                {currentLocation.addresses.map((address, index) => (
                  <div key={index} className="pl-13">
                    <p className="text-gray-700">{address.main}</p>
                    <p className="text-sm text-gray-500">{address.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hours & Phone */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-kinee-gray rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-kinee-blue/10 rounded-full flex items-center justify-center">
                    <Clock size={20} className="text-kinee-blue" />
                  </div>
                  <h3 className="font-bold text-kinee-navy text-sm">
                    Horaires
                  </h3>
                </div>
                <p className="text-gray-700 font-medium">
                  {currentLocation.hours}
                </p>
              </div>

              <div className="bg-kinee-gray rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-kinee-blue/10 rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-kinee-blue" />
                  </div>
                  <h3 className="font-bold text-kinee-navy text-sm">
                    Téléphone
                  </h3>
                </div>
                <a
                  href={`tel:${currentLocation.phone}`}
                  className="text-kinee-lightblue font-medium hover:text-kinee-blue transition-colors"
                >
                  {currentLocation.phone}
                </a>
              </div>
            </div>

            {/* Languages */}
            <div className="bg-kinee-gray rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-kinee-blue/10 rounded-full flex items-center justify-center">
                  <Globe size={20} className="text-kinee-blue" />
                </div>
                <h3 className="font-bold text-kinee-navy">Langues parlées</h3>
              </div>
              <p className="text-gray-700">
                {currentLocation.languages.join(", ")}
              </p>
            </div>

            {/* Transport */}
            {currentLocation.transport.length > 0 && (
              <div className="bg-kinee-gray rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-kinee-blue/10 rounded-full flex items-center justify-center">
                    <Bus size={20} className="text-kinee-blue" />
                  </div>
                  <h3 className="font-bold text-kinee-navy">Les accès</h3>
                </div>
                <ul className="space-y-2">
                  {currentLocation.transport.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      {item.includes("Tramway") ? (
                        <Train size={16} className="text-kinee-lightblue" />
                      ) : (
                        <Bus size={16} className="text-kinee-lightblue" />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
