import React, { useEffect, useState } from "react";
import { Mail, Phone, Heart, Grid2X2Plus } from "lucide-react";
import {
  AiFillFacebook,
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillTwitterCircle,
  AiFillYoutube,
} from "react-icons/ai";
import Image from "next/image";
import { useTheme } from "next-themes";

const year = new Date().getFullYear();

const about = [
  { title: "About Us", href: "#" },
  { title: "Sustainability", href: "#" },
  { title: "Press", href: "#" },

  { title: "Accessibility", href: "#" },
];

const discover = [
  { title: "How to Buy", href: "#" },
  { title: "How to Sell", href: "#" },
  { title: "Mobile apps", href: "#" },
];
const help = [
  { title: "Help Center", href: "#" },
  { title: "Contact Support", href: "#" },
  { title: "Teams and conditions", href: "#" },
];

const socialLinks = [
  { icon: <AiFillFacebook className="size-4" />, link: "#" },
  { icon: <AiFillGithub className="size-4" />, link: "#" },
  { icon: <AiFillInstagram className="size-4" />, link: "#" },
  { icon: <AiFillLinkedin className="size-4" />, link: "#" },
  { icon: <AiFillTwitterCircle className="size-4" />, link: "#" },
  { icon: <AiFillYoutube className="size-4" />, link: "#" },
];

function Footer() {
  const { resolvedTheme } = useTheme();
  return (
    <footer className="bg-gradient-to-b from-background to-muted/20 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className=" text-primary-foreground p-2 rounded-lg">
                <Image
                  src={
                    resolvedTheme === "dark"
                      ? "/images/others/logo-bg.png"
                      : "/images/others/logo.png"
                  }
                  alt="FinTech Logo"
                  width={100}
                  height={100}
                />
              </div>
              <div>
                <h3 className="font-bold text-lg"><span className="text-[#10B981]">RE</span>SHOP</h3>
                <p className="text-muted-foreground text-xs">
                  Give every Item a second life
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm">
              <h1>Shop Smarter, Waste Less, Live Better</h1>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-6">
            <div>
              <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">
                Info
              </h4>
              <ul className="space-y-1">
                {about.slice(0, 4).map(({ href, title }, i) => (
                  <li key={i}>
                    <a
                      className="text-sm hover:text-primary transition-colors"
                      href={href}
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">
                Discover
              </h4>
              <ul className="space-y-1">
                {discover.slice(0, 3).map(({ href, title }, i) => (
                  <li key={i}>
                    <a
                      className="text-sm hover:text-primary transition-colors"
                      href={href}
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">
                Help
              </h4>
              <ul className="space-y-1">
                {help.slice(0, 3).map(({ href, title }, i) => (
                  <li key={i}>
                    <a
                      className="text-sm hover:text-primary transition-colors"
                      href={href}
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-xs uppercase tracking-wide text-muted-foreground">
                Connect
              </h4>
              <div className="flex gap-2">
                {socialLinks.slice(0, 4).map((item, i) => (
                  <a
                    key={i}
                    className="hover:bg-primary hover:text-primary-foreground bg-muted rounded-md p-1.5 transition-colors"
                    target="_blank"
                    href={item.link}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            © {year} FinTech. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
