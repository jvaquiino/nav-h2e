'use client';

import { createContext, useContext } from 'react';
import type { Features } from '@/lib/features';

const FeaturesContext = createContext<Features | null>(null);

export function FeaturesProvider({ value, children }: { value: Features; children: React.ReactNode }) {
  return <FeaturesContext.Provider value={value}>{children}</FeaturesContext.Provider>;
}

export function useFeatures() {
  const features = useContext(FeaturesContext);
  if (!features) throw new Error('useFeatures precisa estar dentro de <FeaturesProvider>');
  return features;
}
