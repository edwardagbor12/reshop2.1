"use client"
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export type MegaMenuItem = {
  id: number;
  label: string;
  subMenus?: {
    items: {
      label: string;
      description: string;
      icon: React.ElementType;
    }[];
  }[];
  link?: string;
};

export interface MegaMenuProps extends React.HTMLAttributes<HTMLUListElement> {
  items: MegaMenuItem[];
  className?: string;
}

const MegaMenu = React.forwardRef<HTMLUListElement, MegaMenuProps>(
  ({ items, className, ...props }, ref) => {
    const [openMenu, setOpenMenu] = React.useState<string | null>(null);
    const [isHover, setIsHover] = React.useState<number | null>(null);
    const itemRefs = React.useRef<Map<string, HTMLLIElement>>(new Map());

    const handleHover = (menuLabel: string | null) => {
      setOpenMenu(menuLabel);
    };

    const getDropdownAlignment = (label: string): "left-0" | "right-0" => {
      const el = itemRefs.current.get(label);
      if (!el) return "left-0";
      const rect = el.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      // If the item's left edge is past the midpoint, align to the right
      return rect.left > viewportWidth / 2 ? "right-0" : "left-0";
    };

    return (
      <ul
        ref={ref}
        className={`relative flex items-center space-x-0 ${className || ""}`}
        {...props}
      >
        {items.map((navItem) => (
          <li
            key={navItem.label}
            ref={(el) => {
              if (el) itemRefs.current.set(navItem.label, el);
              else itemRefs.current.delete(navItem.label);
            }}
            className="relative"
            onMouseEnter={() => handleHover(navItem.label)}
            onMouseLeave={() => handleHover(null)}
          >
            <button
              className="relative flex cursor-pointer items-center justify-center gap-1 py-1.5 px-4 text-[17px]  transition-colors duration-300  group"
              onMouseEnter={() => setIsHover(navItem.id)}
              onMouseLeave={() => setIsHover(null)}
            >
              <span>{navItem.label}</span>
              {navItem.subMenus && (
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 group-hover:rotate-180 ${
                    openMenu === navItem.label ? "rotate-180" : ""
                  }`}
                />
              )}
              {(isHover === navItem.id || openMenu === navItem.label) && (
                <motion.div
                  layoutId="hover-bg"
                  className="absolute inset-0 size-full bg-white/10"
                  style={{ borderRadius: 99 }}
                />
              )}
            </button>

            <AnimatePresence>
              {openMenu === navItem.label && navItem.subMenus && (
                <div
                  className={`absolute top-full w-auto pt-2 z-10 ${getDropdownAlignment(navItem.label)}`}
                >
                  <motion.div
                    className="w-max border border-white/10 bg-[#0A0A0A] p-4"
                    style={{ borderRadius: 16 }}
                    layoutId="menu"
                  >
                    <div className="flex w-fit shrink-0 space-x-9 overflow-hidden">
                      {navItem.subMenus.map((sub, i) => (
                        <motion.div layout key={i} className="w-full">
                          <ul className="space-y-6">
                            {sub.items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <li key={item.label}>
                                  <a href="#" className="flex items-start space-x-3 group">
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-white/30 text-[#10B981] transition-colors duration-300 group-hover:bg- group-hover:text-white">
                                      <Icon className="h-5 w-5 flex-none" />
                                    </div>
                                    <div className="w-max leading-5">
                                      <p className="shrink-0 text-sm font-medium text-white">
                                        {item.label}
                                      </p>
                                      <p className="shrink-0 text-xs text-white/50 transition-colors duration-300 group-hover:text-white">
                                        {item.description}
                                      </p>
                                    </div>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    );
  }
);

MegaMenu.displayName = "MegaMenu";
export default MegaMenu;