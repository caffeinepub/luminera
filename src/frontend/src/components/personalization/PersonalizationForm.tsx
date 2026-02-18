import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePersonalization } from '../../personalization/PersonalizationProvider';
import {
  BODY_SHAPE_OPTIONS,
  SKIN_TONE_BASE_OPTIONS,
  SKIN_TONE_UNDERTONE_OPTIONS,
  type BodyShapeType,
  type SkinToneBase,
  type SkinToneUndertone,
} from '../../personalization/personalizationTypes';

export function PersonalizationForm({ onComplete }: { onComplete?: () => void }) {
  const { state, updateBodyShape, updateSkinTone } = usePersonalization();
  const [localBodyShape, setLocalBodyShape] = useState<BodyShapeType | null>(state.bodyShape);
  const [localSkinBase, setLocalSkinBase] = useState<SkinToneBase | null>(state.skinToneBase);
  const [localSkinUndertone, setLocalSkinUndertone] = useState<SkinToneUndertone | null>(state.skinToneUndertone);

  const handleSave = () => {
    if (localBodyShape) updateBodyShape(localBodyShape);
    if (localSkinBase && localSkinUndertone) updateSkinTone(localSkinBase, localSkinUndertone);
    onComplete?.();
  };

  const isValid = localBodyShape && localSkinBase && localSkinUndertone;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Body Shape</CardTitle>
          <CardDescription>Select the shape that best describes your body type</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={localBodyShape || ''}
            onValueChange={(value) => setLocalBodyShape(value as BodyShapeType)}
          >
            <div className="grid gap-4">
              {BODY_SHAPE_OPTIONS.map((option) => (
                <div key={option.value} className="flex items-start space-x-3">
                  <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-muted-foreground">{option.description}</div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skin Tone</CardTitle>
          <CardDescription>Help us recommend colors that complement you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base mb-3 block">Base Tone</Label>
            <RadioGroup
              value={localSkinBase || ''}
              onValueChange={(value) => setLocalSkinBase(value as SkinToneBase)}
            >
              <div className="flex gap-4">
                {SKIN_TONE_BASE_OPTIONS.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={`base-${option.value}`} />
                    <Label htmlFor={`base-${option.value}`} className="cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label className="text-base mb-3 block">Undertone</Label>
            <RadioGroup
              value={localSkinUndertone || ''}
              onValueChange={(value) => setLocalSkinUndertone(value as SkinToneUndertone)}
            >
              <div className="flex gap-4">
                {SKIN_TONE_UNDERTONE_OPTIONS.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={`undertone-${option.value}`} />
                    <Label htmlFor={`undertone-${option.value}`} className="cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} disabled={!isValid} className="w-full" size="lg">
        Save Preferences
      </Button>
    </div>
  );
}
