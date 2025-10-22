import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const fetchAllProducts = createAsyncThunk(
  "products/fetchAllProducts" ,
  async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    return data;
  }
);

const initialState ={
  data:[],
  isLoading:true,
  isError:false
}
export const productSlice = createSlice(
  {
    name:"products",
    initialState,
    extraReducers:(builder)=>{
       builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
        console.log("~ fulfilled :", state ,action)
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