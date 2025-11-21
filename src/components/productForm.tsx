import { useState } from "react";
import { addProducts } from "../redux/slices/addProductSlice";


const ProductForm = () => {

    const [inputValue, setInputValue] = useState("");

    const handleCreateProduct = () => {
    addProducts
  };

    return (
        <>
            <input
                type="text"
                placeholder="Title"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
                }
            />

            <input
                type="text"
                placeholder="Price"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
                }
            />

            <input
                type="text"
                placeholder="Category"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
                }
            />

            <input
                type="text"
                placeholder="Description"
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
                }
            />


            <button onClick={() => handleCreateProduct()}>Crear comentario</button>
        </>
    )
}

export default ProductForm;