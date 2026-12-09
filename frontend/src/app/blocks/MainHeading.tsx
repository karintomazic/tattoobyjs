import type { ReactNode } from 'react';
import { merriweather } from '@/lib/fonts';

interface MainHeadingProps {
  children: ReactNode;
  className?: string;
}

export default function MainHeading({
  children,
  className = '',
}: MainHeadingProps) {
  return (
    <h2
      className={`mt-2 mb-12 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl ${merriweather.className} ${className}`}
    >
      {children}
    </h2>
  );
}
