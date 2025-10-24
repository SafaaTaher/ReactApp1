import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosInstance from "../../services/apis/axiosInstance";

const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts" ,
  async () => {
    // const response = await fetch("https://fakestoreapi.com/products");
    // const data = await response.json();
    // return data;
    //axios way
    // const response = await axios.get("https://fakestoreapi.com/products");
    // return response.data;
    //axiosInstance way
    const response = await axiosInstance.get("/products");
    return response.data;
  }
);

const initialState ={
  data:[],
  isLoading:true,
  isError:false
}
//ده اللى هعمل لية امبورت فى ال ستور هناك
export const productSlice = createSlice(
  {
    name:"products",
    initialState,
    extraReducers:(builder)=>{
       builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
        console.log("✅ Data fetched successfully:", action.payload);
         state.data = action.payload; // مهم عشان نخزنها في state
         state.isLoading = false;
      });

      builder.addCase(fetchAllProducts.pending, (state, action) => {
        console.log("~ pending :", state ,action)
      });

      builder.addCase(fetchAllProducts.rejected, (state, action) => {
        console.log("~ rejected:", state ,action)
      });
  },
});

const {actions , reducer:productsReducer} = productSlice
export default productsReducer;
export { fetchAllProducts }; //important to be used in Products.jsx