
import React from 'react';
import { ContentPost, ContentType } from '../types';
import LockIcon from './icons/LockIcon';
import PhotoIcon from './icons/PhotoIcon';
import PlayIcon from './icons/PlayIcon';

interface ContentItemProps {
  post: ContentPost;
  isSubscribed: boolean;
  onUnlockPost: (post: ContentPost) => void;
}

const ContentItem: React.FC<ContentItemProps> = ({ post, isSubscribed, onUnlockPost }) => {
  const isLocked = !post.isFree && !isSubscribed;

  const handleItemClick = () => {
    if (isLocked) {
      onUnlockPost(post);
    }
  };

  return (
    <div 
      className="relative aspect-square rounded-lg overflow-hidden group transition-transform duration-300 ease-in-out hover:scale-105"
      onClick={handleItemClick}
    >
      <img 
        src={post.thumbnailUrl} 
        alt={post.caption} 
        className={`w-full h-full object-cover transition-all duration-300 ${isLocked ? 'blur-md' : ''}`}
      />
      
      {post.type === ContentType.PHOTO && (
        <PhotoIcon className="absolute top-2 right-2 w-5 h-5 text-white opacity-80" />
      )}
      {post.type === ContentType.VIDEO && (
        <PlayIcon className="absolute top-2 right-2 w-5 h-5 text-white opacity-80" />
      )}

      {isLocked && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center cursor-pointer">
          <LockIcon className="w-10 h-10 text-white" />
          {post.price && (
            <span className="mt-2 bg-brand-pink text-white text-xs font-bold px-2 py-1 rounded-full">
              ${post.price}
            </span>
          )}
        </div>
      )}

      {!isLocked && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
          <p className="text-white text-xs line-clamp-2">{post.caption}</p>
        </div>
      )}
    </div>
  );
};

export default ContentItem;
