import React from "react";
import { BrowserRouter, Routes, Route, RouterProvider, Router } from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import router from "./routes/routes";
import { Provider } from "react-redux";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      
    </Provider>
      
    
  );
}

export default App;
