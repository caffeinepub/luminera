import type { Product } from '../backend';
import type { BodyShapeType, SkinToneBase, SkinToneUndertone } from '../personalization/personalizationTypes';

// Simple rule-based explanation generator for recommended products
export function generateExplanation(
  product: Product,
  bodyShape: BodyShapeType,
  skinToneBase: SkinToneBase,
  skinToneUndertone: SkinToneUndertone
): string {
  const explanations: string[] = [];

  // Body shape recommendations
  if (bodyShape === 'pear' && (product.category === 'Shirt' || product.category === 'Jacket')) {
    explanations.push('Balances your silhouette');
  } else if (bodyShape === 'inverted-triangle' && (product.category === 'Skirt' || product.category === 'Pants')) {
    explanations.push('Creates balanced proportions');
  } else if (bodyShape === 'hourglass' && product.name.toLowerCase().includes('dress')) {
    explanations.push('Highlights your natural curves');
  } else if (bodyShape === 'rectangle' && product.name.toLowerCase().includes('belt')) {
    explanations.push('Defines your waistline');
  }

  // Color matching based on skin tone
  const hasMatchingColor = product.availableColors.some((color) => {
    const colorLower = color.toLowerCase();
    
    // Cool undertone matches
    if (skinToneUndertone === 'Cool') {
      return colorLower.includes('blue') || colorLower.includes('pink') || colorLower.includes('navy');
    }
    
    // Warm undertone matches
    if (skinToneUndertone === 'Warm') {
      return colorLower.includes('red') || colorLower.includes('beige') || colorLower.includes('orange');
    }
    
    // Neutral undertone matches most colors
    return true;
  });

  if (hasMatchingColor) {
    explanations.push(`Complements ${skinToneUndertone.toLowerCase()} undertones`);
  }

  // Category-specific recommendations
  if (product.category === 'Dress') {
    explanations.push('Versatile wardrobe essential');
  } else if (product.category === 'Jacket') {
    explanations.push('Perfect layering piece');
  }

  return explanations.length > 0 
    ? explanations.join(' • ') 
    : 'Recommended for you';
}
