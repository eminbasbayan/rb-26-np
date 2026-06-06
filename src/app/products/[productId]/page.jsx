"use client"
import { useParams } from 'next/navigation';
import React from 'react'

const ProductDetailsPage = () => {
    const params = useParams();

    console.log(params);
    
  return (
    <div>ProductDetailsPage</div>
  )
}

export default ProductDetailsPage