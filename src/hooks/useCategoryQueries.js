'use client';
import { getCategories, getGroups } from '@/api/apis';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// Query Keys for category management
export const categoryKeys = {
    all: ['categories'],
    lists: () => [...categoryKeys.all, 'list'],
    list: (filters) => [...categoryKeys.lists(), filters],
    details: () => [...categoryKeys.all, 'detail'],
    detail: (id) => [...categoryKeys.details(), id],
    byBusiness: (businessId) => [...categoryKeys.all, 'business', businessId],
    byCategory: (businessId, categoryId) => [...categoryKeys.byBusiness(businessId), categoryId],
};

export const groupKeys = {
    all: ['groups'],
    lists: () => [...groupKeys.all, 'list'],
    list: (filters) => [...groupKeys.lists(), filters],
};

// Optimized categories query
export const useCategories = (businessId, options = {}) => {
    return useQuery({
        queryKey: categoryKeys.byBusiness(businessId),
        queryFn: async () => {
            try {
                const result = await getCategories({ businessId });
                return result || []; // Ensure we always return an array
            } catch (error) {
                console.error('Error fetching categories:', error);
                return []; // Return empty array on error
            }
        },
        enabled: !!businessId,
        staleTime: 10 * 60 * 1000, // 10 minutes
        gcTime: 30 * 60 * 1000, // 30 minutes
        ...options,
    });
};

// Optimized category with subcategory query
export const useCategoryWithSub = (businessId, categoryId, options = {}) => {
    return useQuery({
        queryKey: categoryKeys.byCategory(businessId, categoryId),
        queryFn: async () => {
            try {
                const result = await getCategories({ businessId, categoryId });
                return result || []; // Ensure we always return an array
            } catch (error) {
                console.error('Error fetching category with sub:', error);
                return []; // Return empty array on error
            }
        },
        enabled: !!businessId && !!categoryId,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 15 * 60 * 1000, // 15 minutes
        ...options,
    });
};

// Optimized groups query
export const useGroups = (options = {}) => {
    return useQuery({
        queryKey: groupKeys.lists(),
        queryFn: async () => {
            try {
                const result = await getGroups({});
                return result || []; // Ensure we always return an array
            } catch (error) {
                console.error('Error fetching groups:', error);
                return []; // Return empty array on error
            }
        },
        staleTime: 15 * 60 * 1000, // 15 minutes
        gcTime: 60 * 60 * 1000, // 1 hour
        ...options,
    });
};

// Prefetch hook for categories
export const usePrefetchCategories = () => {
    const queryClient = useQueryClient();

    return (businessId) => {
        queryClient.prefetchQuery({
            queryKey: categoryKeys.byBusiness(businessId),
            queryFn: async () => {
                try {
                    const result = await getCategories({ businessId });
                    return result || [];
                } catch (error) {
                    console.error('Error prefetching categories:', error);
                    return [];
                }
            },
            staleTime: 10 * 60 * 1000,
        });
    };
}; 