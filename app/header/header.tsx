"use client"
import { usePathname } from 'next/navigation';
import {useState, useEffect} from "react";
import styles from "./header.module.css";
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import Link from "next/link";
import { useLang } from "../i18n/LangContext";

export function Header() {
  //マウントをする前にルーティングを処理するとエラーが起きるから、レンダリングが終わるまで待つ
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { t, toggle } = useLang();
  console.log(pathname);

  useEffect(()=>{
    setMounted(true);
  },[])

  return (
    <Navbar fluid rounded className={styles.Navbar}>
      <NavbarBrand>
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Takaki</span>
      </NavbarBrand>
      <div className="flex md:order-2 items-center gap-2">
        <button onClick={toggle}
          className="text-sm px-3 py-1 rounded-full border border-gray-300 hover:bg-gray-100">
          {t.switchTo}
        </button>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink href="/" active = {mounted ? pathname === "/" : false}>
          Home
        </NavbarLink>
        <NavbarLink href="/aboutme" active = {mounted ? pathname === "/aboutme": false}>
          About me
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}

