import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Await, Link, Outlet } from "react-router-dom";
import { fetchAllProducts } from "../../store/productsSlice/productsSlice";

const Products = () => {
//   //products is the name in productSlice
//   “هاتلي الحالة الخاصة بـ slice اسمه products من الـ store العام،
// وبعدين فكها لثلاث قيم: isLoading, isError, و data
  
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const { isLoading, isError, data } = useSelector((state) => state.products);

  if(isLoading){
    return <h2>Loading....</h2>;
  }
  if (isError) {
    return <h2>Failed to load products.</h2>;
  }



  return (
    <>
    <div>
      Products
      {[...Array(10).keys()].map((num) => (
        //السلاش اللى فى الأول دى مهمه جدا
        <Link key={num} to={`ProductDetails/${num + 1}`} className="mx-5">
          {num + 1}
        </Link>
      ))}
      <Outlet />
    </div>
    <ul>
      { data.length >0 ?
      (data.map((products) => (
          <li key={products.id}>
            {products.title} - ${products.price}
          </li>
        )) ): (<p>No Products Available</p>)

      }
    </ul>
    </>
  );
};

export default Products;
