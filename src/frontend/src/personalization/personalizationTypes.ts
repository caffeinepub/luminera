import type { BodyType, SkinTone } from '../backend';

export type BodyShapeType = 'pear' | 'rectangle' | 'hourglass' | 'inverted-triangle';

export type SkinToneBase = 'Light' | 'Medium' | 'Dark';
export type SkinToneUndertone = 'Cool' | 'Warm' | 'Neutral';

export interface PersonalizationState {
  bodyShape: BodyShapeType | null;
  skinToneBase: SkinToneBase | null;
  skinToneUndertone: SkinToneUndertone | null;
}

// Map frontend body shape to backend BodyType with typical measurements
export function mapBodyShapeToBodyType(shape: BodyShapeType): BodyType {
  const baseMetrics = {
    height: 165,
    weight: 60,
    torsoLength: 45,
    armLength: 60,
    bspineCurvature: 0.1,
  };

  switch (shape) {
    case 'pear':
      return {
        ...baseMetrics,
        shoulderWidth: 38,
        chestSize: 85,
        waistSize: 68,
        hipSize: 98,
      };
    case 'rectangle':
      return {
        ...baseMetrics,
        shoulderWidth: 40,
        chestSize: 88,
        waistSize: 75,
        hipSize: 90,
      };
    case 'hourglass':
      return {
        ...baseMetrics,
        shoulderWidth: 40,
        chestSize: 92,
        waistSize: 68,
        hipSize: 95,
      };
    case 'inverted-triangle':
      return {
        ...baseMetrics,
        shoulderWidth: 44,
        chestSize: 95,
        waistSize: 72,
        hipSize: 88,
      };
  }
}

export function mapSkinTone(base: SkinToneBase, undertone: SkinToneUndertone): SkinTone {
  return {
    base,
    undertone,
  };
}

export const BODY_SHAPE_OPTIONS: { value: BodyShapeType; label: string; description: string }[] = [
  { value: 'pear', label: 'Pear', description: 'Hips wider than shoulders' },
  { value: 'rectangle', label: 'Rectangle', description: 'Balanced proportions' },
  { value: 'hourglass', label: 'Hourglass', description: 'Defined waist, balanced bust & hips' },
  { value: 'inverted-triangle', label: 'Inverted Triangle', description: 'Shoulders wider than hips' },
];

export const SKIN_TONE_BASE_OPTIONS: { value: SkinToneBase; label: string }[] = [
  { value: 'Light', label: 'Light' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Dark', label: 'Dark' },
];

export const SKIN_TONE_UNDERTONE_OPTIONS: { value: SkinToneUndertone; label: string }[] = [
  { value: 'Cool', label: 'Cool' },
  { value: 'Warm', label: 'Warm' },
  { value: 'Neutral', label: 'Neutral' },
];
