import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface RatingProps {
  rating: number;
  maxRating?: number;
  showNumber?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  rating,
  maxRating = 5,
  showNumber = true,
  size = 'md',
  className,
}) => {
  const sizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= maxRating; i++) {
      if (rating >= i) {
        stars.push(
          <Star key={i} className={cn(sizes[size], 'fill-amber-400 text-amber-400')} />
        );
      } else if (rating >= i - 0.5) {
        stars.push(
          <StarHalf key={i} className={cn(sizes[size], 'fill-amber-400 text-amber-400')} />
        );
      } else {
        stars.push(
          <Star key={i} className={cn(sizes[size], 'text-slate-300')} />
        );
      }
    }
    return stars;
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {renderStars()}
      {showNumber && (
        <span className={cn('ml-1 font-medium text-slate-700', textSizes[size])}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default Rating;
