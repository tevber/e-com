"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

const page_size = 12;

const Page = () => {
  const params = useParams();
  const id = params.product;
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [productsCategory, setProductsCategory] = useState([]);

  const fetchData = async () => {
    const response = await fetch(`https://dummyjson.com/products/${id}`);

    const data = await response.json();

    setProducts(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchCategoryData = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/?category=${products.category}&limit=5`
    );

    const data = await response.json();

    console.log(data);
    setProductsCategory(data.products);
  };

  useEffect(() => {
    fetchCategoryData();
  }, [products]);

  return (
    <div>
      <div className="sticky top-0 right-0 left-0 z-50 w-full height-[5vh] opacity-90 backdrop-blur-3xl bg-white border-b-1 border-b-gray-500 flex justify-center">
        <Button
          className="font-bold h-[70px] text-[20px] opacity-100 text-black bg-white"
          onClick={() => router.push("/")}
        >
          {" "}
          E-commerce
        </Button>
      </div>
      <div className="ml-[10vw] mr-[5vw] flex justify-center flex-col">
        <div className="flex flex-row mt-6 text-sm mb-5">
          <div
            onClick={() => router.push("/")}
            className="text-gray-500 underline-offset-4 hover:underline"
          >
            Home /{" "}
          </div>
          <div
            onClick={() => router.push("/products?page=1")}
            className="text-gray-500 mr-2 ml-2 underline-offset-4 hover:underline"
          >
            Products{" "}
          </div>
          <div className="text-gray-500">/</div>
          <div className="font-bold ml-2"> {products?.title}</div>
        </div>
        <div className="flex flex-row">
          <div className="flex flex-col">
            <div className="flex flex-row">
              <img
                src={products.images ? products?.images[0] : "img"}
                className="h-[755px] w-[755px] border-1 flex justify-start rounded-[10px] bg-gray-100 "
              ></img>
              <div className="ml-[3vh]">
                <div className="w-[755px] flex ">
                  <div className="font-extrabold flex text-4xl w-[755px]  flex-wrap">
                    {products?.[0]?.title}
                  </div>
                </div>
                <div className="flex flex-row gap-3 mt-2 ">
                  {/* <div>{Math.ceil(products?.[0]?.rating * 10) / 10}</div> */}
                  <div className="text-gray-500">Brand: {products?.brand}</div>
                </div>
                <div className="flex flex-row mt-5">
                  <div className="font-extrabold text-[30px]">
                    ${products?.price}
                  </div>
                  <div className="flex justify-center align-middle h-[30px]  bg-green-300 text-green-700 text-[15px] rounded-[1000px] mt-2 ml-3 pt-[3px] pl-1 pr-1">
                    {Math.ceil(products?.discountPercentage - 1)}% OFF
                  </div>
                </div>
                <div className="text-gray-500 w-[700px] mt-5 font-semibold">
                  {products?.description}
                </div>

                <div className="flex flex-row mt-4 mb-5">
                  <div className="font-bold">Availability:</div>
                  {products?.availabilityStatus === "In Stock" ? (
                    <div className="font-semibold text-green-600 ml-3">
                      {products?.availabilityStatus}
                    </div>
                  ) : products?.[0]?.availabilityStatus === "Low Stock" ? (
                    <div className="font-bold text-orange-600 ml-3">
                      {products?.[0]?.availabilityStatus}
                    </div>
                  ) : (
                    <div className="font-bold text-red-600 ml-3">
                      {products?.[0]?.availabilityStatus}
                    </div>
                  )}
                </div>
                <div className="font-semibold text-[17px] mt-3 mb-2">
                  Quantity
                </div>
                <select className="border-1 rounded-[5px] w-[100px] h-[35px] p-1">
                  <option className="pl-[10px]">1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  <option>7</option>
                  <option>8</option>
                  <option>9</option>
                  <option>10</option>
                </select>
                <div className="flex flex-row pt-3 gap-4 border-b-1 pb-7">
                  <Button className="w-[374px]  h-[40px] text-[16px] font-bold">
                    Add to card
                  </Button>
                  <Button
                    variant="ghost"
                    className="border-1 font-bold w-[359px] text-[16px] h-[40px]"
                  >
                    Add to wishlist
                  </Button>
                </div>
                <div>
                  <div className="font-bold">Free shipping</div>
                  <div className="text-gray-500 text-[15px]">
                    Free standard shipping on orders over $50
                  </div>
                </div>
                <div className="mt-3">
                  <div className="font-bold">30-day return</div>
                  <div className="text-gray-500 text-[15px]">
                    Shop with confidence with our 30-day return policy
                  </div>
                </div>
              </div>
            </div>
            <div className="font-bold text-[25px] mt-15 mb-5">
              Related products
            </div>
            <div className="flex flex-row gap-[10px]">
              {productsCategory
                .filter((product) => {
                  return product.id !== products.id;
                })
                .map((product, index) => {
                  return (
                    <div key={index} className=" pb-[100px] pl-[20px]">
                      <div className="w-[385px] h-[600px] rounded-[10px]   flex flex-col border-1 pl-[10px] pt-[20px] hover:bg-gray-100 ">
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
                          <button
                            onClick={() =>
                              router.push(`/products/${product.id}`)
                            }
                            className="text-[20px] flex justify-end bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 pl-5 pr-5 rounded-3xl"
                          >
                            view details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
