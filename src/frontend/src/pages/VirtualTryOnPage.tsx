import { useState, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import { usePersonalization } from '../personalization/PersonalizationProvider';
import { PersonalizationForm } from '../components/personalization/PersonalizationForm';
import { PersonalizationSummary } from '../components/personalization/PersonalizationSummary';
import { BodyShapeSelector } from '../components/tryon/BodyShapeSelector';
import { TryOnStage } from '../components/tryon/TryOnStage';
import { TryOnItemPicker } from '../components/tryon/TryOnItemPicker';
import { useProducts, useProductDetails } from '../hooks/useQueries';
import type { BodyShapeType } from '../personalization/personalizationTypes';

export function VirtualTryOnPage() {
  const search = useSearch({ from: '/try-on' });
  const preselectedProductId = (search as { productId?: string }).productId;
  
  const { state, isComplete } = usePersonalization();
  const [showPersonalizationDialog, setShowPersonalizationDialog] = useState(false);
  
  // Default to user's body shape or 'rectangle'
  const [selectedBodyShape, setSelectedBodyShape] = useState<BodyShapeType>(
    state.bodyShape || 'rectangle'
  );
  const [selectedProductId, setSelectedProductId] = useState<string | null>(preselectedProductId || null);

  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: preselectedProduct } = useProductDetails(preselectedProductId || '');

  // Update selected body shape when personalization changes
  useEffect(() => {
    if (state.bodyShape) {
      setSelectedBodyShape(state.bodyShape);
    }
  }, [state.bodyShape]);

  // Set preselected product when it loads
  useEffect(() => {
    if (preselectedProduct && !selectedProductId) {
      setSelectedProductId(preselectedProduct.id);
    }
  }, [preselectedProduct, selectedProductId]);

  const selectedProduct = products?.find((p) => p.id === selectedProductId) || null;

  if (productsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-serif font-bold text-foreground">Virtual Try-On</h1>
        <p className="text-muted-foreground mt-2">See how garments look on different body shapes</p>
      </div>

      <PersonalizationSummary onEdit={() => setShowPersonalizationDialog(true)} />

      <div className="grid lg:grid-cols-[1fr,320px] gap-6">
        <div className="space-y-4">
          <BodyShapeSelector value={selectedBodyShape} onChange={setSelectedBodyShape} />
          <TryOnStage bodyShape={selectedBodyShape} selectedProduct={selectedProduct} />
        </div>

        <div>
          {products && products.length > 0 ? (
            <TryOnItemPicker
              products={products}
              selectedProductId={selectedProductId}
              onSelectProduct={setSelectedProductId}
            />
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">No products available</p>
            </div>
          )}
        </div>
      </div>

      <Dialog open={showPersonalizationDialog} onOpenChange={setShowPersonalizationDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Your Preferences</DialogTitle>
          </DialogHeader>
          <PersonalizationForm onComplete={() => setShowPersonalizationDialog(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
