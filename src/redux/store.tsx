import { configureStore } from "@reduxjs/toolkit";
import { addProductSlice } from "./slices/addProductSlice";
import { authSlice } from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    addProduct: addProductSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;