import type { Product } from "../types/productType";

const ProductCardCustomer = ({product}) => {

    return (
        <>
            <p>{product.title}</p>
            <p>{product.price}</p>
            <p>{product.category}</p>
            <p>{product.description}</p>
            <p>{product.image}</p>
        </>
    )

}

export default ProductCardCustomer;