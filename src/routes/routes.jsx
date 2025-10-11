import { createBrowserRouter } from "react-router";
//Pages
import Home from "../pages/Home/home";
import Cart from "../pages/Cart/Cart";
import Register from "../pages/Register/Register";
import Category from "../pages/Category/Category";
import Login from "../pages/Login/Login";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import { Component } from "react";
import NotFound from "../pages/NotFound/NotFound";
//Layouts
import MainLayout from "../Layout/MainLayout/MainLayout";
import AuthLayout from "../Layout/AuthLayout/AuthLayout";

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
        path: "cart",
        Component: Cart,
      },
      {
        path: "category",
        Component: Category,
      },

      {
        path: "productdetails/:id",
        Component: ProductDetails,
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
      },
    ],
  },
]);

export default router;
