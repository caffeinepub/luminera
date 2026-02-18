import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, ArrowLeft, Shirt } from 'lucide-react';
import { useProductDetails } from '../hooks/useQueries';

export function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading } = useProductDetails(productId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Product not found</p>
        <Button onClick={() => navigate({ to: '/' })} variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Catalog
        </Button>
      </div>
    );
  }

  const thumbnailSrc = product.thumbnailPath.startsWith('/images/products/')
    ? '/assets/generated/clothing-thumbs-set.dim_1024x1024.png'
    : product.thumbnailPath;

  return (
    <div className="space-y-6">
      <Button onClick={() => navigate({ to: '/' })} variant="ghost" size="sm">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Catalog
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="overflow-hidden">
          <div className="aspect-square bg-muted">
            <img
              src={thumbnailSrc}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">{product.name}</h1>
            <p className="text-lg text-muted-foreground mt-2">{product.category}</p>
          </div>

          <div>
            <h3 className="font-medium mb-3">Available Colors</h3>
            <div className="flex gap-2 flex-wrap">
              {product.availableColors.map((color) => (
                <Badge key={color} variant="secondary" className="text-sm py-1.5 px-3">
                  {color}
                </Badge>
              ))}
            </div>
          </div>

          <Card className="bg-accent/20 border-accent">
            <CardContent className="p-4">
              <p className="text-sm text-accent-foreground">
                See how this looks on different body types with our virtual try-on feature
              </p>
            </CardContent>
          </Card>

          <Button
            onClick={() => navigate({ to: '/try-on', search: { productId: product.id } })}
            size="lg"
            className="w-full"
          >
            <Shirt className="h-5 w-5 mr-2" />
            Try On Virtual Mannequin
          </Button>
        </div>
      </div>
    </div>
  );
}
