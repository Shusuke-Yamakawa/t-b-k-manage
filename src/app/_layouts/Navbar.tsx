"use client";

import { Tooltip, UnstyledButton, rem } from "@mantine/core";
import { type IconHome2, IconLogout } from "@tabler/icons-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from "./Navbar.module.css";

type NavbarLinkProps = {
  icon: typeof IconHome2;
  label: string;
  active?: boolean;
  className?: string;
  onClick?(): void;
};

const NavbarLink = ({
  icon: Icon,
  label,
  active,
  className,
  onClick,
}: NavbarLinkProps) => (
  <Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
    <UnstyledButton
      onClick={onClick}
      className={className ? `${classes.link} ${className}` : classes.link}
      data-active={active || undefined}
    >
      <Icon style={{ width: rem(20), height: rem(20) }} stroke={1.5} />
    </UnstyledButton>
  </Tooltip>
);

const data = [
  { link: "/court", label: "エントリー" },
  { link: "/entry", label: "状況" },
  { link: "/card", label: "利用者" },
  { link: "/manage", label: "管理" },
];

type NavbarProps = {
  mobileBar?: boolean;
};

export const Navbar = ({ mobileBar = false }: NavbarProps) => {
  const pathname = usePathname();
  const linkClassName = mobileBar
    ? `${classes.link} ${classes.mobileBarLink}`
    : classes.link;
  const links = data.map((item) => (
    <Link
      href={item.link}
      className={linkClassName}
      data-active={item.link === pathname || undefined}
      key={item.label}
    >
      <span>{item.label}</span>
    </Link>
  ));
  return (
    <nav
      className={
        mobileBar ? `${classes.navbar} ${classes.mobileBar}` : classes.navbar
      }
    >
      <div
        className={
          mobileBar
            ? `${classes.navbarMain} ${classes.mobileBarMain}`
            : classes.navbarMain
        }
      >
        {links}
      </div>
      <NavbarLink
        icon={IconLogout}
        label="Logout"
        className={mobileBar ? classes.mobileBarLink : undefined}
        onClick={async () => {
          console.log("logout");
          await signOut();
          window.location.href = "/login";
        }}
      />
    </nav>
  );
};
