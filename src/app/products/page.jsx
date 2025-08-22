"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const [products, setProduct] = useState([]);
  const [totalProduct, setTotalProduct] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputValue, setInputValue] = useState("");

  const fetchData = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${inputValue}&limit=12&skip=${
        12 * (currentPage - 1)
      }`
    );

    const data = await response.json();

    setProduct(data.products);
    setTotalProduct(data.total);
  };

  useEffect(() => {
    fetchData();
  }, [inputValue, currentPage]);

  function generateSequentialArray(length, startValue = 1) {
    return Array.from({ length: length }, (_, i) => i + startValue);
  }

  const ProductPage = Math.ceil(totalProduct / 12);

  console.log(products);

  const productPageNum = generateSequentialArray(ProductPage);
  return (
    <div>
      <div className="sticky top-0 right-0 left-0 z-50 w-full height-[5vh] opacity-90 backdrop-blur-3xl bg-white border-b-1 border-b-gray-500 flex justify-center">
        <button
          className="font-bold h-[70px] text-[20px] opacity-100"
          onClick={() => router.push("/")}
        >
          {" "}
          E-commerce
        </button>
      </div>
      <input
        className="flex justify-end border-1 rounded-[5px] w-[300px] border-black mb-5 mt-5 ml-83 pl-2 pr-2 pt-1 pb-1"
        placeholder="search products..."
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      ></input>
      <div className="pt-1">
        <div className="flex flex-row justify-center flex-wrap pl-[150px] pr-[150px]">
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
      <div className="flex flex-row justify-center gap-3 mb-5">
        {productPageNum.map((page, index) => {
          return (
            <div key={index}>
              <Button
                variant={page === currentPage ? "default" : "secondary"}
                className="border-1 h-[30px] w-[20px] "
                onClick={() => {
                  router.push(`/products?page=${page}`);
                  setCurrentPage(page);
                }}
              >
                {page}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
