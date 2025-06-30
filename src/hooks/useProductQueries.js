'use client';
import { getProduct, getProductPricing, getProducts } from '@/api/apis';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// Query Keys for better cache management
export const productKeys = {
    all: ['products'],
    lists: () => [...productKeys.all, 'list'],
    list: (filters) => [...productKeys.lists(), filters],
    details: () => [...productKeys.all, 'detail'],
    detail: (id) => [...productKeys.details(), id],
    pricing: (productId) => [...productKeys.detail(productId), 'pricing']
};

// Optimized product list query
export const useProducts = (filters = {}) => {
    return useQuery({
        queryKey: productKeys.list(filters),
        queryFn: () => getProducts(filters),
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 5 * 60 * 1000, // 5 minutes
        keepPreviousData: true // Keep previous data while fetching new data
    });
};

// Optimized single product query
export const useProduct = (productId, options = {}) => {
    return useQuery({
        queryKey: productKeys.detail(productId),
        queryFn: () => getProduct({ productId }),
        enabled: !!productId,
        staleTime: 10 * 60 * 1000, // 10 minutes for product details
        gcTime: 30 * 60 * 1000, // 30 minutes
        ...options
    });
};

// Optimized product pricing query
export const useProductPricing = (productId, businessId, options = {}) => {
    return useQuery({
        queryKey: productKeys.pricing(productId),
        queryFn: () => getProductPricing({ productId, businessId }),
        enabled: !!productId && !!businessId,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 15 * 60 * 1000, // 15 minutes
        ...options
    });
};

// Prefetch hook for better UX
export const usePrefetchProduct = () => {
    const queryClient = useQueryClient();

    return (productId) => {
        queryClient.prefetchQuery({
            queryKey: productKeys.detail(productId),
            queryFn: () => getProduct({ productId }),
            staleTime: 10 * 60 * 1000
        });
    };
};

// Optimized search products query
export const useSearchProducts = (searchTerm, businessId) => {
    return useQuery({
        queryKey: ['searchProducts', searchTerm, businessId],
        queryFn: () => getProducts({ search: searchTerm, businessId }),
        enabled: !!searchTerm && !!businessId,
        staleTime: 1 * 60 * 1000, // 1 minute for search results
        gcTime: 3 * 60 * 1000,
        keepPreviousData: true
    });
}; 