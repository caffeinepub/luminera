import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';
import type { Product } from '../../backend';

interface RecommendedProductRowProps {
  product: Product;
  explanation: string;
}

export function RecommendedProductRow({ product, explanation }: RecommendedProductRowProps) {
  const thumbnailSrc = product.thumbnailPath.startsWith('/images/products/')
    ? '/assets/generated/clothing-thumbs-set.dim_1024x1024.png'
    : product.thumbnailPath;

  return (
    <Link to="/product/$productId" params={{ productId: product.id }}>
      <Card className="overflow-hidden hover:shadow-soft transition-shadow cursor-pointer group">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="w-24 h-24 bg-muted rounded-md overflow-hidden flex-shrink-0">
              <img
                src={thumbnailSrc}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
              <div className="flex items-start gap-2 mt-2">
                <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-primary/90">{explanation}</p>
              </div>
              <div className="flex gap-1 flex-wrap mt-2">
                {product.availableColors.slice(0, 4).map((color) => (
                  <Badge key={color} variant="outline" className="text-xs">
                    {color}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
