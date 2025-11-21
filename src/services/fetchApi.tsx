import { useState, useEffect } from 'react';

const useProducts = () => {

    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getProducts = async () => {
            try {
                const data = await fetch('https://fakestoreapi.com/products?limit=20').then((res) => res.json());
                setProducts(data.docs);
                
            } catch (error: any) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        getProducts();
    }, [])

    return {products, error, loading }

};

export default useProducts;