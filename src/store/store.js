import { configureStore } from '@reduxjs/toolkit'
import  counterReducer  from './counterSlice/counterSlice'
import rootReducer from './rootReducer';

export const store = configureStore({
  reducer: rootReducer
  
  
  // {
  //    counterState : counterReducer
  // },
});