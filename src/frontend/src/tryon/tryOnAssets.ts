import type { BodyShapeType } from '../personalization/personalizationTypes';

// Map body shapes to mannequin sprite positions in the generated sprite sheet
// The mannequin-set image contains 4 body shapes in a 2x2 grid
export function getMannequinSpritePosition(bodyShape: BodyShapeType): { x: number; y: number } {
  switch (bodyShape) {
    case 'pear':
      return { x: 0, y: 0 }; // Top-left
    case 'rectangle':
      return { x: 50, y: 0 }; // Top-right
    case 'hourglass':
      return { x: 0, y: 50 }; // Bottom-left
    case 'inverted-triangle':
      return { x: 50, y: 50 }; // Bottom-right
  }
}

// For the initial version, we'll use a simple overlay approach
// Products will be displayed as overlays on the mannequin
export function getProductOverlayStyle(productCategory: string): React.CSSProperties {
  // Position overlays based on category
  switch (productCategory.toLowerCase()) {
    case 'shirt':
    case 'jacket':
    case 'hoodie':
    case 'cardigan':
      return {
        top: '25%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
      };
    case 'dress':
      return {
        top: '25%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '65%',
        height: '55%',
      };
    case 'skirt':
    case 'pants':
    case 'shorts':
      return {
        top: '50%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
      };
    default:
      return {
        top: '30%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '50%',
      };
  }
}
