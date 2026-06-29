"use client";
import * as React from "react";

import { Shirt,  HandbagIcon, Watch, ShelvingUnit  } from "lucide-react";
import {
  GiGemChain,
  GiHeartBottle,
  GiAmpleDress,
  GiChelseaBoot,
  GiBallerinaShoes,
  GiBathtub,
  GiNightSleep,
  GiSchoolBag 
} from "react-icons/gi";
import { FaWallet,FaChildDress,FaThermometer,FaShapes } from "react-icons/fa6";
import MegaMenu, { MegaMenuItem } from "./middle";
import { MdBoy,MdToys,MdOutlineStroller,MdOutlinePregnantWoman  } from "react-icons/md";
import { AiFillSafetyCertificate } from "react-icons/ai";

const MegaMenuDemo = () => {
  const NAV_ITEMS: MegaMenuItem[] = [
    {
      id: 1,
      label: "Womens",
      subMenus: [
        {
          items: [
            {
              label: "Clothing",
              description: "Everyday wear, dresses, and seasonal styles.",
              icon: GiAmpleDress,
            },
            {
              label: "Shoes",
              description: "Comfortable flats, heels, sneakers, and boots.",
              icon: GiBallerinaShoes,
            },
          ],
        },
        {
          items: [
            {
              label: "Bags",
              description: "Handbags, totes, clutches, and travel essentials.",
              icon: HandbagIcon,
            },
            {
              label: "Accessories",
              description: "Jewelry, scarves, belts, and finishing touches.",
              icon: GiGemChain,
            },
          ],
        },
        {
          items: [
            {
              label: "Beauty",
              description: "Skincare, makeup, and self-care favorites.",
              icon: GiHeartBottle,
            },
          ],
        },
      ],
    },
    {
      id: 2,
      label: "Mens",
      subMenus: [
        {
          items: [
            {
              label: "Clothing",
              description: "Everyday essentials, smart fits, and casual wear.",
              icon: Shirt,
            },
            {
              label: "Shoes",
              description: "Sneakers, boots, loafers, and everyday comfort.",
              icon: GiChelseaBoot,
            },
          ],
        },
        {
          items: [
            {
              label: "Bags",
              description: "Backpacks, work bags, duffels, and travel gear.",
              icon: HandbagIcon,
            },
            {
              label: "Accessories",
              description: "Watches, belts, wallets, and finishing details.",
              icon: Watch,
            },
            {
              label: "Grooming",
              description:
                "Skincare, grooming tools, and daily care essentials.",
              icon: FaWallet,
            },
          ],
        },
      ],
    },
    {
      id: 3,
      label: "Designer",
      subMenus: [
        {
          items: [
            {
              label: "Desiger Women",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Designer Men",
              description: "The latest posts and changes",
              icon: Watch,
            },
          ],
        },
      ],
    },
     {
      id: 4,
      label: "Kids",
      subMenus: [
        {
          items: [
            {
              label: "Girls dresses",
              description: "",
              icon: FaChildDress,
            },
            {
              label: "Boys dresses",
              description: "",
              icon: MdBoy,
            },
             {
              label: "Toys",
              description: "",
              icon: MdToys ,
            },
              {
              label: "Strollers",
              description: "",
              icon: MdOutlineStroller ,
            },
          ],
        },
         {
          items: [
            {
              label: "Furniture & deco",
              description: "",
              icon: ShelvingUnit,
            },
            {
              label: "Bathing & changing",
              description: "",
              icon: GiBathtub,
            },
             {
              label: "Childproofing & safety equipments",
              description: "",
              icon: AiFillSafetyCertificate ,
            },
              {
              label: "Health & pregnancy",
              description: "",
              icon: FaThermometer ,
            },
          ],
        },
         {
          items: [
            {
              label: "Nusing & Feeding",
              description: "",
              icon: MdOutlinePregnantWoman,
            },
            {
              label: "Sleep & bedding",
              description: "",
              icon: GiNightSleep,
            },
             {
              label: "School Supply",
              description: "",
              icon: GiSchoolBag ,
            },
              {
              label: "other's kid items",
              description: "",
              icon: FaShapes ,
            },
          ],
        },
      ],
    },
    {
      id: 5,
      label: "Home",
      subMenus: [
        {
          items: [
            {
              label: "Small ketchen appliancies",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Cookware & bakeware",
              description: "",
              icon: Watch,
            },
             {
              label: "kitchen tools",
              description: "",
              icon: Watch,
            },
             {
              label: "Tableware",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Household care",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Celebrations & holidays",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
      ],
    },
     {
      id: 6,
      label: "Electronics",
      subMenus: [
        {
          items: [
            {
              label: "Small ketchen appliancies",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Cookware & bakeware",
              description: "",
              icon: Watch,
            },
             {
              label: "kitchen tools",
              description: "",
              icon: Watch,
            },
             {
              label: "Tableware",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Household care",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Celebrations & holidays",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
      ],
    },
     {
      id: 7,
      label: "Entartainment",
      subMenus: [
        {
          items: [
            {
              label: "Small ketchen appliancies",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Cookware & bakeware",
              description: "",
              icon: Watch,
            },
             {
              label: "kitchen tools",
              description: "",
              icon: Watch,
            },
             {
              label: "Tableware",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Household care",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Celebrations & holidays",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
      ],
    },
     {
      id: 8,
      label: "Hobbies $ collectibles",
      subMenus: [
        {
          items: [
            {
              label: "Small ketchen appliancies",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Cookware & bakeware",
              description: "",
              icon: Watch,
            },
             {
              label: "kitchen tools",
              description: "",
              icon: Watch,
            },
             {
              label: "Tableware",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Household care",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Celebrations & holidays",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
      ],
    },
     {
      id: 9,
      label: "Sports & outdoors",
      subMenus: [
        {
          items: [
            {
              label: "Small ketchen appliancies",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Cookware & bakeware",
              description: "",
              icon: Watch,
            },
             {
              label: "kitchen tools",
              description: "",
              icon: Watch,
            },
             {
              label: "Tableware",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Household care",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
        {
          items: [
            {
              label: "Celebrations & holidays",
              description: "",
              icon: GiAmpleDress,
            },
            {
              label: "Textiles",
              description: "",
              icon: Watch,
            },
             {
              label: "Home accessories",
              description: "",
              icon: Watch,
            },
             {
              label: "Office supplies",
              description: "",
              icon: Watch,
            },
          ],
        },
      ],
    },
    // { id: 4, label: "Enterprise", link: "#" },
    // { id: 5, label: "Docs", link: "#" },
    // { id: 6, label: "Pricing", link: "#" },
  ];

  return (
    <div className="relative flex items-start justify-center gap-3 dark:text-white text-black w-full">
      <MegaMenu items={NAV_ITEMS} />
    </div>
  );
};

export { MegaMenuDemo };
