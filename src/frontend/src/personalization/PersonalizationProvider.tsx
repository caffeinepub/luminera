import { createContext, useContext, type ReactNode } from 'react';
import { usePersistedPersonalization } from './usePersistedPersonalization';
import type { PersonalizationState, BodyShapeType, SkinToneBase, SkinToneUndertone } from './personalizationTypes';

interface PersonalizationContextValue {
  state: PersonalizationState;
  updateBodyShape: (bodyShape: BodyShapeType | null) => void;
  updateSkinTone: (base: SkinToneBase | null, undertone: SkinToneUndertone | null) => void;
  reset: () => void;
  isComplete: boolean;
}

const PersonalizationContext = createContext<PersonalizationContextValue | undefined>(undefined);

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const personalization = usePersistedPersonalization();

  return (
    <PersonalizationContext.Provider value={personalization}>
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within PersonalizationProvider');
  }
  return context;
}
