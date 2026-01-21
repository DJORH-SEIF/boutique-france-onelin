
import React from 'react';

interface SuccessScreenProps {
  onReset: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ onReset }) => {
  return (
    <div className="max-w-xl mx-auto text-center py-20 animate-fade-in px-4">
      <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h2 className="text-4xl font-display font-bold text-gray-800 mb-4">Paiement Réussi !</h2>
      <div className="bg-pink-50 border-2 border-pink-100 p-8 rounded-3xl mb-8">
        <p className="text-xl text-pink-600 font-bold mb-4">Félicitations !</p>
        <p className="text-gray-700 leading-relaxed italic text-lg">
          "Votre commande a été validée avec succès. Vous recevrez votre colis à l'adresse indiquée dans moins de 24 heures."
        </p>
      </div>
      
      <p className="text-gray-500 mb-10">
        Un email de confirmation vous a été envoyé. Merci pour votre confiance envers Rose Luxe.
      </p>
      
      <button 
        onClick={onReset}
        className="px-10 py-4 bg-gray-800 text-white font-bold rounded-2xl hover:bg-gray-900 transition-all transform hover:scale-105 shadow-xl"
      >
        Retour à la boutique
      </button>
    </div>
  );
};

export default SuccessScreen;
