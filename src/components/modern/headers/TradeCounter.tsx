"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import SearchBox from "@/components/layout/SearchBox";
import Logo from "../Logo";
import { megaGroups } from "@/data/navigation";
import { site, whatsappLink } from "@/data/site";
import { CartIcon, CarIcon, IconBtn, MegaNav, MenuIcon, MobileMenu, UserIcon } from "./parts";

/** Option A. Trade strip on top, wide search, mega menus under the logo. The classic full ecommerce layout. */
export default function TradeCounter({ sticky = true }: { sticky?: boolean }) {
  const { cartCount, setCartOpen, vehicle } = useStore();
  const [menu, setMenu] = useState(false);

  return (
    <header className={`${sticky ? "sticky top-0" : "relative"} z-40 bg-white`}>
      <div className="bg-neutral-950 text-xs text-neutral-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5">
          <Link href="/wholesale" className="hover:text-white">
            Trade login and registration
          </Link>
          <span className="hidden md:inline">{site.hoursShort}</span>
          <span className="hidden items-center gap-5 xl:flex">
            <Link href="/#fitment" className="hover:text-white">
              Fitment centres
            </Link>
            <Link href="/wholesale" className="hover:text-white">
              Wholesale
            </Link>
          </span>
          <a href={whatsappLink("Hi Winch-In")} className="hover:text-white">
            WhatsApp {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 xl:gap-x-8 xl:py-2">
          <Link href="/" aria-label="Winch-In home" className="shrink-0">
            <Logo />
          </Link>
          <div className="hidden xl:block">
            <MegaNav groups={megaGroups} />
          </div>
          <div className="order-last w-full md:order-none md:max-w-2xl md:flex-1 xl:max-w-none">
            <SearchBox id="trade-search" variant="modern" />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Link href="/wholesale" className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-100 lg:inline-flex">
              <UserIcon />
              Account
            </Link>
            <Link href="/#garage" aria-label={vehicle ? `My vehicle: ${vehicle.label}` : "Choose your vehicle"} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 hover:bg-neutral-100">
              <CarIcon />
            </Link>
            <IconBtn label={`Open cart, ${cartCount} items`} badge={cartCount} onClick={() => setCartOpen(true)}>
              <CartIcon />
            </IconBtn>
            <IconBtn label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu((v) => !v)} className="lg:hidden">
              <MenuIcon open={menu} />
            </IconBtn>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-neutral-200 lg:block xl:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <MegaNav groups={megaGroups} />
          <ul className="flex items-center gap-7 text-sm font-medium text-neutral-800">
            <li>
              <Link href="/#fitment" className="inline-flex h-11 items-center hover:text-red-600">
                Fitment centres
              </Link>
            </li>
            <li>
              <Link href="/wholesale" className="inline-flex h-11 items-center hover:text-red-600">
                Wholesale
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <MobileMenu open={menu} groups={megaGroups} extra={[{ label: "Fitment centres", href: "/#fitment" }, { label: "Wholesale", href: "/wholesale" }]} onNavigate={() => setMenu(false)} />
    </header>
  );
}
