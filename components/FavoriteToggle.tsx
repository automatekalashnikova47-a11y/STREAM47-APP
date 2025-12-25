
import React from 'react';

interface FavoriteToggleProps {
  id: string;
  isFavorite: boolean;
  onToggle: (id: string) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const FavoriteToggle: React.FC<FavoriteToggleProps> = ({ id, isFavorite, onToggle, size = 'md', className = '' }) => {
  const iconSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xl' : 'text-sm';
  
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle(id);
      }}
      className={`transition-all duration-200 hover:scale-125 focus:outline-none ${className}`}
      title={isFavorite ? `Remove ${id} from favorites` : `Add ${id} to favorites`}
    >
      <i className={`fa-heart ${isFavorite ? 'fa-solid text-red-500' : 'fa-regular text-gray-500'} ${iconSize}`}></i>
    </button>
  );
};

export default FavoriteToggle;
