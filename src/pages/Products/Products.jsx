import React from 'react';
import { useSelector } from 'react-redux';
import { Link, Outlet } from 'react-router';

const Products = () => {
  //products is the name in productSlice
  const productsData = useSelector( ({products})=>products );
  console.log("~productsData =>",productsData);
  return (
    <div>
      Products
      { [...Array(10).keys()].map(num=>(
        //السلاش اللى فى الأول دى مهمه جدا
        <Link key={num} to={`ProductDetails/${num+1}`} className='mx-5'>
          {num+1}
        </Link>
      )) }
      
        <Outlet />
    </div>
  );
}

export default Products;
