import { createBrowserRouter } from "react-router";
//Pages
import Home from "@/pages/Home/Home"
// import Home from "../pages/Home/home";
import Cart from "@/pages/Cart/Cart";
import Register from "@/pages/Register/Register";
import Category from "@/pages/Category/Category";
import Login from "@/pages/Login/Login";
import ProductDetails from "@/pages/ProductDetails/ProductDetails";
import { Component } from "react";
import NotFound from "@/pages/NotFound/NotFound";
//Layouts
import MainLayout from "@/Layout/MainLayout/MainLayout";
import AuthLayout from "@/Layout/AuthLayout/AuthLayout";
import Admin from "@/pages/Admin/Admin";
import authMiddleware from "./middlewares/authMiddleware";
import Products from "../pages/Products/Products";

// import authMiddleware from "@/routes";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,

    children: [
      {
        index: true,
        Component: Home,
      },
      
      {
        path: "admin",
        Component: Admin,
        middleware: [authMiddleware],
      },

      {
        path: "cart",
        Component: Cart,
      },
      {
        path: "category",
        Component: Category,
      },
      {
        path: "products",
        Component: Products,
        // children: [
        //   {
        //      path: "productdetails/:id",
        //      Component: ProductDetails,
        //   },
        // ],
      },
      {
        path: "productdetails/:id",
        Component: ProductDetails,
        loader:async(parms)=>{
          console.log("params ----> " , parms);
        },
      },

      {
        path: "*",
        Component: NotFound,
      },

    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
        action: async ({request})=>{
          let formData = await request.formData();
          const data = Object.fromEntries(formData.entries());
          console.log("~ FormData : " , data);
        }
      },
    ],
  },
]);

export default router;
