'use client';

import Link from 'next/link';

interface Location {
  id: string;
  city: string;
  addresses: string[];
  languages: string | null;
  accessibility: string;
  floor: string;
  transport: string[];
  hours: string;
  phone: string;
  googleMaps: string;
  appleMaps: string;
}

const locations: Location[] = [
  {
    id: 'nice',
    city: 'Nice',
    addresses: [
      '34 Boulevard Paul Montel, 06200 Nice',
      '36 Boulevard Paul Montel, 06200 Nice',
    ],
    languages: 'Anglais, Espagnol, Français, Polonais,\nPortugais et Roumain',
    accessibility: 'Entrée accessible',
    floor: 'Rez-de-chaussée',
    transport: [
      'Bus - Les terrasses - ligne 11',
      'Bus - Normandie - ligne 09',
      'Tramway - Paul Montel - les Moulins - ligne 2',
    ],
    hours: '08h00 - 19h30',
    phone: '+33 4 83 66 03 03',
    googleMaps: 'https://maps.google.com/?q=34+Boulevard+Paul+Montel+Nice',
    appleMaps: 'https://maps.apple.com/?q=34+Boulevard+Paul+Montel+Nice',
  },
  {
    id: 'carros',
    city: 'Carros',
    addresses: [
      'Quartier Saint-Pierre',
      '1038 Route des Plans, 06510 Carros',
    ],
    languages: null,
    accessibility: 'Entrée accessible',
    floor: 'Rez-de-chaussée',
    transport: [],
    hours: '08h00 - 19h30',
    phone: '+33 4 92 13 20 62',
    googleMaps: 'https://maps.google.com/?q=1038+Route+des+Plans+Carros',
    appleMaps: 'https://maps.apple.com/?q=1038+Route+des+Plans+Carros',
  },
];

const labelStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: '14px',
  color: '#94AFB6',
  marginBottom: '6px',
};

const valueStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 400,
  fontSize: '0.8rem',
  color: '#435572',
  lineHeight: '1.6',
};

const Footer = () => {
  return (
    <footer
      id="contact"
      style={{ background: 'linear-gradient(to bottom, #ffffff 0%, #ffffff 400px, #8E9FB9 100%)' }}
    >
      {/* Top bar: logo + social icons */}
      <div
        className="max-w-7xl mx-auto px-8 pt-10 pb-8 flex items-center justify-between"
        style={{ borderBottom: '1px solid #dce5ed' }}
      >
        <Link href="/" aria-label="Kinee - accueil">
          <img
            src="/images/Logo (1).png"
            alt="kinee"
            style={{ width: '143.74px', height: '74.91px', objectFit: 'contain', filter: 'brightness(0) saturate(100%) invert(31%) sepia(17%) saturate(826%) hue-rotate(187deg) brightness(94%) contrast(89%)' }}
          />
        </Link>
        <div className="flex items-center gap-3">
          {/* LinkedIn */}
          <a href="#" aria-label="LinkedIn"
            className="flex items-center justify-center transition-opacity hover:opacity-75"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F1F5F9' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#435572">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          {/* Instagram */}
          <a href="#" aria-label="Instagram"
            className="flex items-center justify-center transition-opacity hover:opacity-75"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F1F5F9' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#435572" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="#435572" stroke="none"/>
            </svg>
          </a>
          {/* Facebook */}
          <a href="#" aria-label="Facebook"
            className="flex items-center justify-center transition-opacity hover:opacity-75"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F1F5F9' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#435572">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Location sections */}
      <div className="max-w-7xl mx-auto px-8 py-10 space-y-12">
        {locations.map((loc, i) => (
          <div key={loc.id}>
            {i > 0 && (
              <div style={{ borderTop: '1px solid #dce5ed', marginBottom: '40px' }} />
            )}

            <h3 style={{
              fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
              fontWeight: 700,
              fontSize: '24px',
              color: '#8E9FB9',
              marginBottom: '24px',
            }}>
              {loc.city}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Col 1 */}
              <div className="space-y-6">
                <div>
                  <p style={labelStyle}>Nos adresses</p>
                  {loc.addresses.map((addr, idx) => (
                    <p key={idx} style={valueStyle}>{addr}</p>
                  ))}
                </div>
                {loc.languages && (
                  <div>
                    <p style={labelStyle}>Langues parlées</p>
                    <p style={{ ...valueStyle, whiteSpace: 'pre-line' }}>{loc.languages}</p>
                  </div>
                )}
              </div>

              {/* Col 2 */}
              <div className="space-y-6">
                <div>
                  <p style={labelStyle}>Informations pratiques</p>
                  <p style={valueStyle}>{loc.accessibility}</p>
                  <p style={valueStyle}>{loc.floor}</p>
                </div>
                {loc.transport.length > 0 && (
                  <div>
                    <p style={labelStyle}>Les accès</p>
                    {loc.transport.map((t, idx) => (
                      <p key={idx} style={valueStyle}>{t}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Col 3 */}
              <div>
                <p style={labelStyle}>Horaires & Coordonnées</p>
                <p style={valueStyle}>{loc.hours}</p>
                <p style={valueStyle}>{loc.phone}</p>
              </div>
            </div>

            {/* Map buttons */}
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={loc.googleMaps} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: '#435572', color: '#fff', width: '159px', height: '48px', borderRadius: '24px', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none', justifyContent: 'center' }}
              >
                {/* Google G logo */}
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google Maps
              </a>
              <a href={loc.appleMaps} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: '#435572', color: '#fff', width: '159px', height: '48px', borderRadius: '24px', fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none', justifyContent: 'center' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Apple plan
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-8 pb-6" style={{ borderTop: '1px solid #dce5ed', paddingTop: '16px' }}>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: '0.75rem', color: '#ffffff' }}>
          © Copyright Kinee 2026. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
