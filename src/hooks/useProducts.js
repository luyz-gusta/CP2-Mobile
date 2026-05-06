import { useCallback, useEffect, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '../firebase/productService';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getProducts();
      setProducts(list);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const save = useCallback(
    async (id, data) => {
      if (id) {
        await updateProduct(id, data);
      } else {
        await createProduct(data);
      }
      await reload();
    },
    [reload],
  );

  const remove = useCallback(
    async (id) => {
      await deleteProduct(id);
      await reload();
    },
    [reload],
  );

  return { products, loading, reload, save, remove };
}
