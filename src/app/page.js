"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const [products, setProduct] = useState([]);
  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=4");

    const data = await response.json();
    console.log(data.products);
    setProduct(data.products);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="sticky width-[50vw] height-[5vh] backdrop-opacity-85 bg-white border-b-1 border-b-gray-500 flex justify-center">
        <button
          className="font-bold h-[70px] text-[20px]"
          onClick={() => router.push(`/`)}
        >
          {" "}
          E-commerce
        </button>
      </div>
      <div className="pt-30">
        <div className="gap-4 flex justify-center text-[40px] font-bold">
          Featured products
        </div>
        <div className="gap-4 flex justify-center text-[20px]  text-gray-500">
          Check out our most popular items that customers love.
        </div>
        <div className="flex flex-row justify-center">
          {products.map((product, index) => {
            return (
              <div key={index} className=" pb-[100px] pl-[20px]">
                <div
                  className="w-[385px] h-[600px] rounded-[10px]   flex flex-col border-1 pl-[10px] pt-[20px] hover:bg-gray-100"
                  onClick={() => router.push(`/products/${product.id}`)}
                >
                  <img
                    src={product.images[0]}
                    className="h-[355px] w-[355px] flex justify-start"
                  ></img>
                  <div className="w-[355px] flex flex-wrap flex-row ">
                    <div className="font-bold flex text-[20px] w-[355px] flex-wrap">
                      {product.title}
                    </div>
                  </div>
                  <div className="text-[15px] w-[355px]  text-gray-500 flex justify-start">
                    {product.category}
                  </div>
                  <div className="flex flex-row  w-[355px] pt-[100px] justify-between">
                    <div className="font-bold text-[20px] flex justify-start ">
                      ${product.price}
                    </div>
                    <div className="text-[20px] flex justify-end bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 pl-5 pr-5 rounded-3xl">
                      view details
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center pt-5">
        <Button
          className="text-[15px] text-white font-bold"
          onClick={() => router.push(`/products?page=1`)}
        >
          view All Products
        </Button>
      </div>
    </div>
  );
};
export default Page;
