import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { useProducts } from '../hooks/useQueries';
import { ProductCard } from '../components/products/ProductCard';
import { usePersonalization } from '../personalization/PersonalizationProvider';

export function CatalogPage() {
  const navigate = useNavigate();
  const { data: products, isLoading } = useProducts();
  const { isComplete } = usePersonalization();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-foreground">Discover</h1>
          <p className="text-muted-foreground mt-2">Explore our curated collection</p>
        </div>
        {isComplete && (
          <Button onClick={() => navigate({ to: '/recommendations' })} size="lg">
            <Sparkles className="h-4 w-4 mr-2" />
            View Personalized Picks
          </Button>
        )}
      </div>

      {!products || products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
