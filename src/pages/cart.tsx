import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect } from "react";
import type { Product } from "../types/productType";
import { clearCart, setCart } from "../redux/slices/cartSlice";

export const CartList = () => {
  const cartSlice = useSelector((state: RootState) => state.productsSlice.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    const getCart = async () => {
      dispatch(clearCart());
    };

    getCart();
  }, []);

  return (
    <>
      <h1>Tu carrito de compras</h1>
      {cartSlice.map((product: Product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <h3>{product.price}</h3>
          <h3>{product.category}</h3>
          <h3>{product.description}</h3>
          <button>Eliminar del carrito</button>
        </div>
      ))}
    </>
  );
};
