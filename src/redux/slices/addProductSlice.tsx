import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Product = {
    product: Product;
}

type InitialState = {   
    products: Product[];
};

const initialState: InitialState = {
    products: [],
}

export const addProductSlice = createSlice({
   
    name: "product",
    initialState,

    reducers: {
        addProducts: (state, action: PayloadAction<Product>) => {
        state.products = [...state.products, action.payload];
        },  
    }
});

export const { addProducts } = addProductSlice.actions;
export default addProductSlice.reducer;