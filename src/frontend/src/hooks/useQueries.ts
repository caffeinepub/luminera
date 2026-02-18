import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, BodyType, SkinTone } from '../backend';

export function useProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductDetails(productId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      try {
        return await actor.getProductDetails(productId);
      } catch (error) {
        console.error('Product not found:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useRecommendations(bodyType: BodyType | null, skinTone: SkinTone | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['recommendations', bodyType, skinTone],
    queryFn: async () => {
      if (!actor || !bodyType || !skinTone) return [];
      return actor.getRecommendations(bodyType, skinTone);
    },
    enabled: !!actor && !isFetching && !!bodyType && !!skinTone,
  });
}

export function useTryOnAsset(productId: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<string | null>({
    queryKey: ['tryOnAsset', productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      try {
        return await actor.tryOnProduct(productId);
      } catch (error) {
        console.error('Try-on asset not found:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}
