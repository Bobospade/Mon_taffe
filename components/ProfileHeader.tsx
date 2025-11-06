
import React from 'react';
import { MODEL_NAME, MODEL_USERNAME, MODEL_BIO, SUBSCRIPTION_PRICE } from '../constants';

interface ProfileHeaderProps {
  onSubscribeClick: () => void;
  isSubscribed: boolean;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ onSubscribeClick, isSubscribed }) => {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative">
        <img 
          src="https://picsum.photos/seed/avatar/128/128" 
          alt="Model Avatar" 
          className="w-32 h-32 rounded-full border-4 border-brand-pink object-cover"
        />
      </div>
      <h1 className="text-3xl font-bold mt-4 text-white">{MODEL_NAME}</h1>
      <p className="text-brand-pink">{MODEL_USERNAME}</p>
      
      <div className="flex space-x-6 mt-4 text-sm">
        <div>
          <span className="font-bold text-white">1.2K</span>
          <span className="text-gray-400"> Posts</span>
        </div>
        <div>
          <span className="font-bold text-white">3.1M</span>
          <span className="text-gray-400"> Fans</span>
        </div>
        <div>
          <span className="font-bold text-white">5.6M</span>
          <span className="text-gray-400"> Likes</span>
        </div>
      </div>

      <p className="max-w-md mt-4 text-gray-300">
        {MODEL_BIO}
      </p>

      {!isSubscribed && (
        <button 
          onClick={onSubscribeClick}
          className="mt-6 w-full max-w-sm bg-gradient-to-r from-brand-pink to-brand-purple text-white font-bold py-3 px-6 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg"
        >
          Subscribe for ${SUBSCRIPTION_PRICE}/month
        </button>
      )}
      {isSubscribed && (
         <div className="mt-6 w-full max-w-sm bg-brand-gray-light text-green-400 font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
           </svg>
           <span>Subscribed</span>
         </div>
      )}
    </header>
  );
};

export default ProfileHeader;
