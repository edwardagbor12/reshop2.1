import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoginSide from "@/components/ui/register.side";
import Image from "next/image";
import Link from "next/link";

import React from "react";
const Register = () => {
  return (
    <div className="max-h-screen w-full flex justify-between items-center p-5">
      <div className="w-1/2 h-full flex justify-center items-center rounded-2xl">
        <LoginSide/>
      </div>
      <div className="w-1/2 h-full flex flex-col justify-center items-center gap-4  rounded-2xl">
        <div className="flex justify-center items-center flex-col gap-5">
          {/* <div className="p-3 mt-2">
            <Link href={"/"} className=" w-13 h-10 bg-black rounded-2xl  ">
              <Image
                src={"/images/others/logo-bg.png"}
                alt="Logo"
                width={70}
                height={70}
                className="object-contain bg-black dark:bg-none"
              
              />
            </Link>
            <h1 className="text-xl text-center font-bold">Welcome</h1>
            <p className="text-sm text-center mt-4">
              Your marketplace for discovering, buying, and selling amazing
              products..
            </p>
          </div> */}
          <div className="flex justify-center items-center gap-5">
            <Link href={"https://www.facebook.com"} className="w-30 h-10 relative border rounded-2xl cursor-pointer">
              <Image
                src={"/images/others/face-bg.png"}
                alt="Facebook"
                fill
                className="object-contain"
              />
            </Link>
            <div className="w-30 h-10 border rounded-2xl flex justify-center items-center cursor-pointer">
              <Image
                src={"/images/others/google.png"}
                alt="google"
                width={50}
                height={50}
                className="object-contain"
              />
            </div>
            <div className="w-30 h-10 border rounded-2xl  flex justify-center items-center cursor-pointer">
              <Image
                src={"/images/others/tiktok.png"}
                alt="tiktok"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-3 w-full">
          <div className="w-[25%] h-0.5 bg-black" />
          <p>OR</p>
          <div className="w-[25%] h-0.5 bg-black" />
        </div>
        <form action="">
          <Label className="flex justify-center items-start gap-2 flex-col p-2">
            <p className="text-left text-[15px] font-semibold pl-3">Name</p>
            <Input
              type="text"
              placeholder="Enter your name"
              className="max-w-100 w-90 focus:outline-none focus:border focus:border-[#10B981] outline-none hover:shadow-3xl"
            />
          </Label>
          <Label className="flex justify-center items-start gap-2 flex-col p-2">
            <p className="text-left text-[15px] font-semibold pl-3">Email</p>
            <Input
              type="email"
              placeholder="you@example.com"
              className="max-w-100 w-90 focus:outline-none focus:border focus:border-[#10B981] outline-none hover:shadow-3xl"
            />
          </Label>
          <Label className="flex justify-center items-start gap-2 flex-col p-2">
            <p className="text-left text-[15px] font-semibold pl-3">Password</p>
            <Input
              type="password"
              placeholder="Enter your password"
              className="max-w-100 w-90 focus:outline-none focus:border focus:border-[#10B981] outline-none hover:shadow-3xl"
            />
          </Label>
          <div className="flex justify-center items-center w-full mt-4">
            <Button
              type="submit"
              className="bg-[#10B981] hover:bg-[#059669] text-white w-90 h-10 rounded-xl text-[15px] font-semibold cursor-pointer"
            >
              sign up
            </Button>
          </div>
          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <a href="/auth/login" className="text-[#10B981] hover:underline">
              Log in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
