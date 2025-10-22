import { combineSlices } from "@reduxjs/toolkit";
import { counterSlice } from "./counterSlice/counterSlice";
import { productSlice } from "./productsSlice/productsSlice";

export const rootReducer = combineSlices(counterSlice , productSlice);

export default rootReducer;