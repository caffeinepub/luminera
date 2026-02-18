import { getMannequinSpritePosition, getProductOverlayStyle } from '../../tryon/tryOnAssets';
import type { BodyShapeType } from '../../personalization/personalizationTypes';
import type { Product } from '../../backend';

interface TryOnStageProps {
  bodyShape: BodyShapeType;
  selectedProduct: Product | null;
}

export function TryOnStage({ bodyShape, selectedProduct }: TryOnStageProps) {
  const spritePosition = getMannequinSpritePosition(bodyShape);
  
  // Use generated placeholder for product overlay
  const productImageSrc = selectedProduct?.thumbnailPath.startsWith('/images/products/')
    ? '/assets/generated/clothing-thumbs-set.dim_1024x1024.png'
    : selectedProduct?.thumbnailPath;

  return (
    <div className="relative w-full aspect-[3/4] bg-gradient-to-b from-muted/30 to-muted/60 rounded-lg overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/luminera-backdrop.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Mannequin sprite - using CSS background-position to show the correct body shape */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/mannequin-set.dim_1024x1024.png)',
          backgroundSize: '200% 200%',
          backgroundPosition: `${spritePosition.x}% ${spritePosition.y}%`,
          opacity: 0.6,
        }}
      />

      {/* Product overlay */}
      {selectedProduct && (
        <div
          className="absolute"
          style={getProductOverlayStyle(selectedProduct.category)}
        >
          <div className="relative w-full h-full">
            <img
              src={productImageSrc}
              alt={selectedProduct.name}
              className="w-full h-full object-contain drop-shadow-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 rounded-b-lg">
              <p className="text-white text-sm font-medium">{selectedProduct.name}</p>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder when no product selected */}
      {!selectedProduct && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-muted-foreground text-center px-4">
            Select a garment to see it on the mannequin
          </p>
        </div>
      )}
    </div>
  );
}
