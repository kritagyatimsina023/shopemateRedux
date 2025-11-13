import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./cartSlice";

// central configuraiton point for all our slices
// this store is going to return our state
export const store = configureStore({
  reducer: {
    // assiging reducers
    cartState: cartReducer,
    // for eg
    // locationState:locationReducer
  },
});
