import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Product } from '../../backend';

interface TryOnItemPickerProps {
  products: Product[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
}

export function TryOnItemPicker({ products, selectedProductId, onSelectProduct }: TryOnItemPickerProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-medium text-sm text-muted-foreground">Select Garment</h3>
      <ScrollArea className="h-[500px] pr-4">
        <div className="space-y-2">
          {products.map((product) => {
            const isSelected = product.id === selectedProductId;
            const thumbnailSrc = product.thumbnailPath.startsWith('/images/products/')
              ? '/assets/generated/clothing-thumbs-set.dim_1024x1024.png'
              : product.thumbnailPath;

            return (
              <Card
                key={product.id}
                className={`cursor-pointer transition-all hover:shadow-soft ${
                  isSelected ? 'ring-2 ring-primary shadow-soft' : ''
                }`}
                onClick={() => onSelectProduct(product.id)}
              >
                <CardContent className="p-3">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                      <img
                        src={thumbnailSrc}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{product.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{product.category}</p>
                      <div className="flex gap-1 mt-1.5 flex-wrap">
                        {product.availableColors.slice(0, 2).map((color) => (
                          <Badge key={color} variant="outline" className="text-xs py-0">
                            {color}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
