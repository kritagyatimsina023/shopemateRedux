import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartList: [], // to access state.cartList
    total: 0, // to access this state.total
  },
  reducers: {
    // has an access to current state
    // action hold two information type and payload (Type is which action needed to be perfomred and payload containes the information of the object)
    // payload is the object that we are getting
    add(state, action) {
      const updatedCartList = state.cartList.concat(action.payload);
      const total = state.total + action.payload.price; // current + new item price
      // keeping all the previous cart and also the updateone
      return { ...state, total: total, cartList: updatedCartList };
    },
    remove(state, action) {
      //   console.log(action.payload);
      const updateCartList = state.cartList.filter(
        (product) => product.id !== action.payload.id
      );
      const total = state.total - action.payload.price;
      return { ...state, total, cartList: updateCartList };
    },
  },
});

// all this export needed to be stored in store
export const { add, remove } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
