import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface SkeletonProps {
  variant?: 'text' | 'card' | 'image' | 'circle';
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({ variant = 'text', className }) => {
  const baseStyles = 'animate-pulse bg-slate-200 rounded';

  const variants = {
    text: 'h-4 w-full',
    card: 'h-48 w-full',
    image: 'h-64 w-full',
    circle: 'h-12 w-12 rounded-full',
  };

  return <div className={cn(baseStyles, variants[variant], className)} />;
};

export default Skeleton;
