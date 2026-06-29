"use client";
import Image from "next/image";
import React, { useState } from "react";
import ElectricBorder from "../ElectricBorder";
import { Heart } from "lucide-react";
import { IoMdHeart } from "react-icons/io";
import { Button } from "./button";

interface CardProps {
  product: {
    id: number;
    image: string;
    name: string;
    description: string;
    price: number;
  };
}

export const Card = ({ product }: CardProps) => {
  const [hovered, setHovered] = useState(false);

  if (!product) return null;

  const cardContent = (
    <div className="w-75 h-120 p-3 relative overflow-hidden cursor-pointer rounded-2xl border hover:shadow-3xl transition-all duration-300 ease-in-out">
      <div className="w-full h-[70%] relative">
        <Image
          src={product.image}
          alt="Card"
          fill
          className="object-cover p-1 rounded-2xl z-20"
        />
        <div className="absolute top-2 right-2 z-30">
          <IoMdHeart className="text-2xl cursor-pointer text-red-600 " />
        </div>
      </div>
      <div className="p-4 flex justify-between items-start flex-col h-[30%]">
        <h2 className="font-bold">{product.name}</h2>
        <p className="text-sm">{product.description}</p>
        <div className="flex justify-between items-center gap-50 ">
          <p className="text-[18px] font-semibold">{product.price}$</p>
         
        </div>
        <div className="flex justify-center items-center ml-7 pt-1">
           <Button className="w-50 h-8 font-semibold">Add to Cart</Button>
        </div>
       
      </div>
    </div>
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered ? (
        <ElectricBorder borderRadius={16}>{cardContent}</ElectricBorder>
      ) : (
        <div className="rounded-2xl border">{cardContent}</div>
      )}
    </div>
  );
};
