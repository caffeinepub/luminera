import { useState, useEffect } from 'react';
import type { PersonalizationState, BodyShapeType, SkinToneBase, SkinToneUndertone } from './personalizationTypes';

const STORAGE_KEY = 'luminera_personalization';

function loadFromStorage(): PersonalizationState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load personalization from storage:', error);
  }
  return {
    bodyShape: null,
    skinToneBase: null,
    skinToneUndertone: null,
  };
}

function saveToStorage(state: PersonalizationState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save personalization to storage:', error);
  }
}

export function usePersistedPersonalization() {
  const [state, setState] = useState<PersonalizationState>(loadFromStorage);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const updateBodyShape = (bodyShape: BodyShapeType | null) => {
    setState((prev) => ({ ...prev, bodyShape }));
  };

  const updateSkinTone = (base: SkinToneBase | null, undertone: SkinToneUndertone | null) => {
    setState((prev) => ({ ...prev, skinToneBase: base, skinToneUndertone: undertone }));
  };

  const reset = () => {
    setState({
      bodyShape: null,
      skinToneBase: null,
      skinToneUndertone: null,
    });
  };

  const isComplete = state.bodyShape !== null && state.skinToneBase !== null && state.skinToneUndertone !== null;

  return {
    state,
    updateBodyShape,
    updateSkinTone,
    reset,
    isComplete,
  };
}
