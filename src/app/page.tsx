"use client";

import Navbar from "@/components/nav/navbar";
import Hero from "@/components/ui/hero";
import Image from "next/image";
import { products } from "../../utils/products.utils";
import { Card } from "@/components/ui/card";
import { BlurredStagger } from "@/components/SplitText";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />

      <div className="mt-2 mb-5">
        <p className="text-3xl font-bold p-3 mb-5">
          Most Look For
        </p>

        <div className="flex justify-center items-center flex-wrap gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/general/Product-Details/${product.id}`}
            >
              <Card product={product} />
            </Link>
          ))}
        </div>

        <div className="mt-20 p-5 h-full w-[90%] rounded-2xl border-t-2 mx-auto flex flex-col items-center">
          <BlurredStagger text="How it Works" />

          <div className="flex gap-10 mt-5">
            <p className="text-xl font-semibold hover:underline cursor-pointer">
              I am a Seller
            </p>
          </div>

          <div className="w-full flex justify-center gap-10 mt-10 flex-wrap">

            <div className="flex flex-col items-center">
              <div className="relative w-60 h-60">
                <Image
                  src="/images/others/pic.jpeg"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              <p>Lorem ipsum dolor sit amet.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-60 h-60">
                <Image
                  src="/images/others/earn.jpeg"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              <p>Lorem ipsum dolor sit amet.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-60 h-60">
                <Image
                  src="/images/others/share.jpeg"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              <p>Lorem ipsum dolor sit amet.</p>
            </div>

          </div>
        </div>

        <div className="flex justify-center mt-10">
          <Button className="bg-[#10B981] h-12 w-36 cursor-pointer">
            Show More
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}