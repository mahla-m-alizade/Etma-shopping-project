'use client';
import { getFilters, getSendingMethod } from '@/api/apis';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// Query Keys for filter management
export const filterKeys = {
    all: ['filters'],
    lists: () => [...filterKeys.all, 'list'],
    list: (filters) => [...filterKeys.lists(), filters],
    byProduct: (productId) => [...filterKeys.all, 'product', productId]
};

export const sendingMethodKeys = {
    all: ['sendingMethods'],
    lists: () => [...sendingMethodKeys.all, 'list'],
    list: (filters) => [...sendingMethodKeys.lists(), filters]
};

// Optimized filters query
export const useFilters = (productId = null, options = {}) => {
    return useQuery({
        queryKey: productId ? filterKeys.byProduct(productId) : filterKeys.lists(),
        queryFn: async () => {
            try {
                const result = await getFilters({ productId });
                return result || []; // Ensure we always return an array
            } catch (error) {
                console.error('Error fetching filters:', error);
                return []; // Return empty array on error
            }
        },
        staleTime: 10 * 60 * 1000, // 10 minutes
        gcTime: 30 * 60 * 1000, // 30 minutes
        ...options
    });
};

// Optimized sending method query
export const useSendingMethods = (options = {}) => {
    return useQuery({
        queryKey: sendingMethodKeys.lists(),
        queryFn: async () => {
            try {
                const result = await getSendingMethod({});
                return result || []; // Ensure we always return an array
            } catch (error) {
                console.error('Error fetching sending methods:', error);
                return []; // Return empty array on error
            }
        },
        staleTime: 15 * 60 * 1000, // 15 minutes
        gcTime: 60 * 60 * 1000, // 1 hour
        ...options
    });
};

// Prefetch hook for filters
export const usePrefetchFilters = () => {
    const queryClient = useQueryClient();

    return (productId = null) => {
        queryClient.prefetchQuery({
            queryKey: productId ? filterKeys.byProduct(productId) : filterKeys.lists(),
            queryFn: async () => {
                try {
                    const result = await getFilters({ productId });
                    return result || [];
                } catch (error) {
                    console.error('Error prefetching filters:', error);
                    return [];
                }
            },
            staleTime: 10 * 60 * 1000
        });
    };
}; 