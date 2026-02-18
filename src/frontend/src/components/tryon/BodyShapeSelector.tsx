import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { BODY_SHAPE_OPTIONS, type BodyShapeType } from '../../personalization/personalizationTypes';

interface BodyShapeSelectorProps {
  value: BodyShapeType;
  onChange: (value: BodyShapeType) => void;
}

export function BodyShapeSelector({ value, onChange }: BodyShapeSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-base">Mannequin Body Shape</Label>
      <RadioGroup value={value} onValueChange={(v) => onChange(v as BodyShapeType)}>
        <div className="grid grid-cols-2 gap-3">
          {BODY_SHAPE_OPTIONS.map((option) => (
            <div
              key={option.value}
              className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-accent/50 transition-colors cursor-pointer"
            >
              <RadioGroupItem value={option.value} id={`shape-${option.value}`} />
              <Label htmlFor={`shape-${option.value}`} className="cursor-pointer flex-1">
                <div className="font-medium text-sm">{option.label}</div>
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
}
