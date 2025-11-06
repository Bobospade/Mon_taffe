import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        //backgroundImage: "url('/splash-image.jpg')", // Remplace par ton image dans public/
        backdropFilter: 'blur(10px)', // Effet flou
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Couche sombre pour lisibilité
      }}
    >
      <div className="text-center animate-fade-in text-white">
        <h1 className="text-4xl font-bold">Bienvenue 🌶️ dans l'univers de Clara</h1>
        <p className="mt-4 text-lg">Préparez-vous pour une expérience exclusive...</p>
        <div className="mt-6">
          {/* <a href="https://www.binance.com/fr/register?ref=TON_REFERRAL_CODE" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            Convertir via mon referral Binance
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;