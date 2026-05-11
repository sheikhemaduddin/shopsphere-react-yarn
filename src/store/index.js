import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";
import orderReducer from "./slices/orderSlice";
export const store = configureStore({ reducer: { cart: cartReducer, wishlist: wishlistReducer, orders: orderReducer }, middleware: g=>g({serializableCheck:false}) });