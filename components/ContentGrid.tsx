
import React from 'react';
import { ContentPost } from '../types';
import ContentItem from './ContentItem';

interface ContentGridProps {
  posts: ContentPost[];
  isSubscribed: boolean;
  onUnlockPost: (post: ContentPost) => void;
}

const ContentGrid: React.FC<ContentGridProps> = ({ posts, isSubscribed, onUnlockPost }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
      {posts.map(post => (
        <ContentItem 
          key={post.id} 
          post={post} 
          isSubscribed={isSubscribed}
          onUnlockPost={onUnlockPost}
        />
      ))}
    </div>
  );
};

export default ContentGrid;
