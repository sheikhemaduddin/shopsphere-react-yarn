import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name:"cart", initialState:{items:[]},
  reducers:{
    addToCart(state,{payload}){const ex=state.items.find(i=>i.id===payload.id&&i.size===payload.size);if(ex)ex.qty+=1;else state.items.push({...payload,qty:1});},
    removeFromCart(state,{payload}){state.items=state.items.filter(i=>!(i.id===payload.id&&i.size===payload.size));},
    updateQty(state,{payload:{id,size,qty}}){const i=state.items.find(i=>i.id===id&&i.size===size);if(i)i.qty=qty;},
    clearCart(state){state.items=[];},
  }
});
export const {addToCart,removeFromCart,updateQty,clearCart}=cartSlice.actions;
export const selectCartTotal=s=>s.cart.items.reduce((a,i)=>a+i.price*i.qty,0);
export const selectCartCount=s=>s.cart.items.reduce((a,i)=>a+i.qty,0);
export default cartSlice.reducer;