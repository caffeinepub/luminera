import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings } from 'lucide-react';
import { usePersonalization } from '../../personalization/PersonalizationProvider';

export function PersonalizationSummary({ onEdit }: { onEdit: () => void }) {
  const { state, isComplete } = usePersonalization();

  if (!isComplete) {
    return (
      <div className="bg-accent/20 border border-accent rounded-lg p-4">
        <p className="text-sm text-accent-foreground mb-3">
          Set your preferences to get personalized recommendations
        </p>
        <Button onClick={onEdit} size="sm" variant="default">
          Set Preferences
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Your Profile</p>
          <div className="flex gap-2">
            <Badge variant="secondary">{state.bodyShape}</Badge>
            <Badge variant="secondary">{state.skinToneBase} · {state.skinToneUndertone}</Badge>
          </div>
        </div>
      </div>
      <Button onClick={onEdit} size="sm" variant="ghost">
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  );
}
