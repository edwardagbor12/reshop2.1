"use client";
import Navbar from "@/components/nav/navbar";
import Hero from "@/components/ui/hero";
import Image from "next/image";
import { products } from "../../utils/products.utils";
import { Card } from "@/components/ui/card";
import { BlurredStagger } from "@/components/SplitText";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="mt-2  mb-5">
        <p className="text-3xl font-bold p-3 mb-5">Most Look For</p>
        <div className="flex justify-center items-center flex-wrap gap-6">
          {products.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-20 p-5 h-full w-300 rounded-2xl border-t-2 m-auto relative  flex justify-center items-center flex-col">
          <BlurredStagger text="How it Works" />
          <div className="flex justify-center items-center gap-10 mt-5 p-5">
            <p className="text-xl font-semibold hover:underline hover:cursor-pointer">
              I am a Seller
            </p>
          </div>
          <div className="w-full h-80 gap-10  flex justify-center items-center">
            <div className="w-1/3 h-full flex justify-center items-center flex-col ">
              <div className="w-120 h-120 relative">
                <Image
                  src={"/images/others/pic.jpeg"}
                  alt="How it Works"
                  fill
                  className="object-contain"
                />
              </div>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br />{" "}
                Quod rem deserunt mollitia.
              </p>
            </div>
            <div className="w-1/3 h-full flex justify-center items-center flex-col ">
              <div className="w-120 h-120 relative">
                <Image
                  src={"/images/others/earn.jpeg"}
                  alt="How it Works"
                  fill
                  className="object-contain"
                />
              </div>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod
                rem deserunt mollitia.
              </p>
            </div>
            <div className="w-1/3 h-full flex justify-center items-center flex-col ">
              <div className="w-120 h-120 relative">
                <Image
                  src={"/images/others/share.jpeg"}
                  alt="How it Works"
                  fill
                  className="object-contain"
                />
              </div>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quod
                rem deserunt mollitia.
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center mt-10">
          <Button className="bg-[#10B981] text-sm font-semibold text-white cursor-pointer h-12 w-35">Show More</Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
