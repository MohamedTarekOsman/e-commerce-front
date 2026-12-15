import { useEffect, useState } from 'react';
import baseUrl from '../../Api/baseUrl';

/**
 * The subcategories that belong to one category, straight from the API.
 *
 * The category page shows them as chips above the grid, so the list is fetched
 * for the category in the URL rather than hardcoded here: adding a subcategory
 * in the dashboard is enough for it to appear in the shop.
 */
const useSubCategoriesOfCategory = (categoryId) => {
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!categoryId) {
        setSubCategories([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const res = await baseUrl.get(`/api/v1/subcategories?category=${categoryId}&limit=100`);
        if (!cancelled) setSubCategories(res && res.data && res.data.data ? res.data.data : []);
      } catch (e) {
        if (!cancelled) setSubCategories([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  return [subCategories, loading];
};

export default useSubCategoriesOfCategory;
