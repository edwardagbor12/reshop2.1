import Image from "next/image";
import React from "react";
import { Button } from "./button";

const Hero = () => {
  return (
    <div className="relative flex justify-center items-center w-full">
      <div className="w-full h-150 z-5">
        <Image
          src="/images/others/reshop.png"
          sizes="1"
          fill
          alt="Hero"
          className="object-cover"
        />
      </div>
      <div className="absolute z-15 right-10">
        <h1 className="text-6xl text-white">
          Giver Every Style a <br />{" "}
          <b className="text-[#10B981]">Second Life </b>{" "}
        </h1>
        <p className="text-white">
          A community-driven marketplace where style stays affordable, <br />{" "}
          sustainable, and always in motion.
        </p>
        <div className="flex justify-center items-center gap-5">
          <Button className="text-xl w-35 h-10 font-bold bg-white text-black">
            Learn More
          </Button>
          <Button className="bg-[#10B981] text-xl w-35 h-10 font-bold text-white">
            Sell Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
