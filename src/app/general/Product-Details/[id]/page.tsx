import Image from "next/image";
import {
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
} from "lucide-react";

import { products } from "../../../../../utils/products.utils";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const ProductPage = async ({ params }: Props) => {
  const { id } = await params;
  const product = products.find(
    (item) => item.id.toString() === id
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="text-sm text-gray-500 mb-8">
          {/* Home / Shop / {product.category} / {product.name} */}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          <div>
            <div className="border rounded-2xl overflow-hidden bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                width={700}
                height={700}
                className="w-full h-[550px] object-contain"
              />
            </div>
          </div>

          <div>

            <p className="text-[#10B981] font-semibold">
              {/* {product.brand} */}
            </p>

            <h1 className="text-5xl font-bold mt-3">
              {product.name}
            </h1>

            <div className="mt-8 flex items-center gap-4">
              <h2 className="text-4xl font-bold text-[#10B981]">
                {product.price.toLocaleString()} FCFA
              </h2>

              {/* {product.oldPrice && (
                <span className="line-through text-gray-400">
                  {product.oldPrice.toLocaleString()} FCFA
                </span>
              )} */}
            </div>

            <p className="mt-6 text-gray-600 leading-8">
              {product.description}
            </p>

            <hr className="my-8" />

            <div className="flex items-center justify-between">

              <div>

                <p className="font-semibold mb-3">
                  Quantity
                </p>

                <div className="flex border rounded-lg">

                  <button className="w-12 h-12 flex justify-center items-center">
                    <Minus size={18} />
                  </button>

                  <div className="w-12 h-12 border-x flex justify-center items-center">
                    1
                  </div>

                  <button className="w-12 h-12 flex justify-center items-center">
                    <Plus size={18} />
                  </button>

                </div>

              </div>

              <div>

                <p className="text-[#10B981] font-semibold">
                  ● In Stock
                </p>

                <p className="text-gray-500 text-sm">
                  Ready to ship
                </p>

              </div>

            </div>

            <div className="space-y-4 mt-10">

              <button className="w-full bg-[#10B981] text-white py-4 rounded-xl font-semibold">
                Add To Cart
              </button>

              <button className="w-full bg-black text-white py-4 rounded-xl font-semibold">
                Buy Now
              </button>

            </div>

            <div className="grid grid-cols-3 gap-5 mt-8">

              <div className="text-center border rounded-xl p-4">
                <ShieldCheck className="mx-auto text-[#10B981]" />
                <p>Secure Payment</p>
              </div>

              <div className="text-center border rounded-xl p-4">
                <RotateCcw className="mx-auto text-[#10B981]" />
                <p>7 Days Return</p>
              </div>

              <div className="text-center border rounded-xl p-4">
                <Truck className="mx-auto text-[#10B981]" />
                <p>Free Delivery</p>
              </div>

            </div>

            <button className="w-full mt-6 border rounded-xl py-4 flex justify-center items-center gap-2">
              <Heart size={20} />
              Add To Wishlist
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}

export default ProductPage 