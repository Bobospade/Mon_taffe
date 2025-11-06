
import React, { useState, useEffect } from 'react';
import { CRYPTO_WALLET_ADDRESS, SUBSCRIPTION_PRICE } from '../constants';
import { ContentPost } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  post: ContentPost | null;
  subscriptionPrice: number;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose, onConfirm, post, subscriptionPrice }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const price = post?.price ?? subscriptionPrice;
  const title = post ? `Unlock this post for $${price}` : `Subscribe for $${subscriptionPrice}/month`;
  const description = post ? `To see this content, send $${price} in crypto to the address below.` : `To get full access, send $${subscriptionPrice} in crypto to the address below.`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CRYPTO_WALLET_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-brand-gray-light rounded-2xl shadow-xl w-full max-w-md p-6 sm:p-8 text-center relative border border-brand-gray-light">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
        <p className="text-gray-400 mb-6">{description}</p>
        
        <div className="bg-brand-gray-medium rounded-lg p-4 mb-4">
          <p className="text-xs text-gray-400 mb-2">ERC-20 / BEP-20 Wallet Address</p>
          <div className="flex items-center justify-between bg-brand-gray-dark p-3 rounded-md">
            <span className="text-sm text-brand-pink break-all mr-2">{CRYPTO_WALLET_ADDRESS}</span>
            <button onClick={copyToClipboard} className="text-gray-300 hover:text-white flex-shrink-0">
              {copied ? (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 mb-6">
          Please ensure you are sending the correct amount and using a compatible network. Payments are non-refundable.
        </p>

        <button 
          onClick={onConfirm}
          className="w-full bg-gradient-to-r from-brand-pink to-brand-purple text-white font-bold py-3 px-6 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg"
        >
          I've Sent The Payment
        </button>
      </div>
    </div>
  );
};

export default SubscriptionModal;
