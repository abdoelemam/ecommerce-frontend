import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
    staleTime: 10 * 60 * 1000,
  });
};

export const useSubcategories = (parentId?: string) => {
  return useQuery({
    queryKey: ['categories', 'subcategories', parentId],
    queryFn: () => categoryService.getSubcategories(parentId!),
    enabled: !!parentId,
    staleTime: 10 * 60 * 1000,
  });
};
