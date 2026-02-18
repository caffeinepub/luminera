import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Loader2, Settings } from 'lucide-react';
import { usePersonalization } from '../personalization/PersonalizationProvider';
import { PersonalizationForm } from '../components/personalization/PersonalizationForm';
import { PersonalizationSummary } from '../components/personalization/PersonalizationSummary';
import { RecommendedProductRow } from '../components/products/RecommendedProductRow';
import { useRecommendations } from '../hooks/useQueries';
import { mapBodyShapeToBodyType, mapSkinTone } from '../personalization/personalizationTypes';
import { generateExplanation } from '../recommendations/explanations';

export function RecommendationsPage() {
  const { state, isComplete } = usePersonalization();
  const [showPersonalizationDialog, setShowPersonalizationDialog] = useState(false);

  const bodyType = state.bodyShape ? mapBodyShapeToBodyType(state.bodyShape) : null;
  const skinTone =
    state.skinToneBase && state.skinToneUndertone
      ? mapSkinTone(state.skinToneBase, state.skinToneUndertone)
      : null;

  const { data: recommendations, isLoading } = useRecommendations(bodyType, skinTone);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-serif font-bold text-foreground">For You</h1>
        <p className="text-muted-foreground mt-2">Personalized recommendations based on your profile</p>
      </div>

      <PersonalizationSummary onEdit={() => setShowPersonalizationDialog(true)} />

      {!isComplete ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            Complete your profile to see personalized recommendations
          </p>
        </div>
      ) : isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : !recommendations || recommendations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No recommendations available at the moment.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recommendations.map((product) => (
            <RecommendedProductRow
              key={product.id}
              product={product}
              explanation={generateExplanation(
                product,
                state.bodyShape!,
                state.skinToneBase!,
                state.skinToneUndertone!
              )}
            />
          ))}
        </div>
      )}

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
