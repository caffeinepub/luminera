import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../../backend';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // Use generated placeholder if thumbnail path is not available
  const thumbnailSrc = product.thumbnailPath.startsWith('/images/products/')
    ? '/assets/generated/clothing-thumbs-set.dim_1024x1024.png'
    : product.thumbnailPath;

  return (
    <Link to="/product/$productId" params={{ productId: product.id }}>
      <Card className="overflow-hidden hover:shadow-soft transition-shadow cursor-pointer group h-full">
        <div className="aspect-square bg-muted relative overflow-hidden">
          <img
            src={thumbnailSrc}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="flex gap-1 flex-wrap">
            {product.availableColors.slice(0, 3).map((color) => (
              <Badge key={color} variant="outline" className="text-xs">
                {color}
              </Badge>
            ))}
            {product.availableColors.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{product.availableColors.length - 3}
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
