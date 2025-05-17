'use client';
import { useMemo, useState } from 'react';

export default function useTableFilter(data = [], filterConfig = []) {
  const [filters, setFilters] = useState({});
  const setFilterValue = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      filterConfig.every(({ key, type }) => {
        const value = filters[key];

        if (
          value === undefined ||
          value === null ||
          value === '' ||
          (Array.isArray(value) && value.length === 0)
        ) {
          return true;
        }

        const itemValue = item[key]?.toString().toLowerCase();

        if (type === 'text') {
          return itemValue?.includes(value.toLowerCase());
        }

        if (type === 'select') {
          return itemValue === value.toLowerCase();
        }

        if (type === 'multi-select') {
          return value.map((v) => v.toLowerCase()).includes(itemValue);
        }

        return true;
      })
    );
  }, [data, filters, filterConfig]);

  const selectOptionsMap = useMemo(() => {
    const map = {};
    filterConfig.forEach(({ key, type }) => {
      if (type === 'select' || type === 'multi-select') {
        const options = new Set();
        data.forEach((item) => item[key] && options.add(item[key]));
        map[key] = Array.from(options);
      }
    });
    return map;
  }, [data, filterConfig]);

  return {
    filters,
    setFilterValue,
    filteredData,
    selectOptionsMap
  };
}
