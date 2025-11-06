import React, { useState, useEffect, useCallback } from 'react';
import ProfileHeader from './components/ProfileHeader';
import ContentGrid from './components/ContentGrid';
import SubscriptionModal from './components/SubscriptionModal';
import SplashScreen from './components/SplashScreen'; // Importe le nouveau composant
import { MOCK_CONTENT, SUBSCRIPTION_PRICE } from './constants';
import { ContentPost } from './types';

function App() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<ContentPost | null>(null);
  const [showSplash, setShowSplash] = useState(true); // Nouvel état pour le splash

  // Effet pour gérer la transition
  useEffect(() => {
  const timer = setTimeout(() => {
    setShowSplash(false);
  }, 3000);
  // Désactive le splash immédiatement en prod si besoin
  if (process.env.NODE_ENV === 'production') {
    setShowSplash(false);
  }
  return () => clearTimeout(timer);
}, []);

  const handleSubscribeClick = useCallback(() => {
    setSelectedPost(null);
    setIsModalOpen(true);
  }, []);

  const handleUnlockPost = useCallback((post: ContentPost) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const confirmSubscription = useCallback(() => {
    setIsSubscribed(true);
    closeModal();
  }, [closeModal]);

  // Afficher le splash screen ou la page principale
  return (
    <div className="min-h-screen bg-brand-gray-dark text-gray-200 font-sans">
      {showSplash ? (
        <SplashScreen />
      ) : (
        <div className="max-w-4xl mx-auto p-4">
          <ProfileHeader onSubscribeClick={handleSubscribeClick} isSubscribed={isSubscribed} />
          <main className="mt-8">
            <ContentGrid
              posts={MOCK_CONTENT}
              isSubscribed={isSubscribed}
              onUnlockPost={handleUnlockPost}
            />
          </main>
          {isModalOpen && (
            <SubscriptionModal
              isOpen={isModalOpen}
              onClose={closeModal}
              onConfirm={confirmSubscription}
              post={selectedPost}
              subscriptionPrice={SUBSCRIPTION_PRICE}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;