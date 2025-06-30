'use client';
import { getAddress, getBusiness, getSupplyRange } from '@/api/apis';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// Query Keys for select components
export const businessKeys = {
    all: ['businesses'],
    lists: () => [...businessKeys.all, 'list'],
    list: (filters) => [...businessKeys.lists(), filters],
};

export const addressKeys = {
    all: ['addresses'],
    lists: () => [...addressKeys.all, 'list'],
    list: (filters) => [...addressKeys.lists(), filters],
};

export const supplyRangeKeys = {
    all: ['supplyRanges'],
    lists: () => [...supplyRangeKeys.all, 'list'],
    list: (filters) => [...supplyRangeKeys.lists(), filters],
};

// Optimized business select query
export const useBusinessSelect = (options = {}) => {
    return useQuery({
        queryKey: businessKeys.lists(),
        queryFn: () => getBusiness(),
        staleTime: 30 * 60 * 1000, // 30 minutes
        gcTime: 2 * 60 * 60 * 1000, // 2 hours
        ...options,
    });
};

// Optimized address select query
export const useAddressSelect = (options = {}) => {
    return useQuery({
        queryKey: addressKeys.lists(),
        queryFn: () => getAddress(),
        staleTime: 15 * 60 * 1000, // 15 minutes
        gcTime: 60 * 60 * 1000, // 1 hour
        ...options,
    });
};

// Optimized supply range select query
export const useSupplyRangeSelect = (options = {}) => {
    return useQuery({
        queryKey: supplyRangeKeys.lists(),
        queryFn: () => getSupplyRange({}),
        staleTime: 20 * 60 * 1000, // 20 minutes
        gcTime: 90 * 60 * 1000, // 1.5 hours
        ...options,
    });
};

// Prefetch hooks for better UX
export const usePrefetchBusinessSelect = () => {
    const queryClient = useQueryClient();

    return () => {
        queryClient.prefetchQuery({
            queryKey: businessKeys.lists(),
            queryFn: () => getBusiness(),
            staleTime: 30 * 60 * 1000,
        });
    };
};

export const usePrefetchAddressSelect = () => {
    const queryClient = useQueryClient();

    return () => {
        queryClient.prefetchQuery({
            queryKey: addressKeys.lists(),
            queryFn: () => getAddress(),
            staleTime: 15 * 60 * 1000,
        });
    };
}; 