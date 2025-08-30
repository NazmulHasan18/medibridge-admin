"use client";
import React from "react";
import { Button, Drawer, Menu } from "antd";
import { Header } from "antd/es/layout/layout";
import Link from "next/link";
import Title from "antd/es/typography/Title";
import {
   CustomerServiceOutlined,
   HomeOutlined,
   IdcardOutlined,
   InfoCircleOutlined,
   LockOutlined,
   MenuOutlined,
   ScheduleOutlined,
   UserAddOutlined,
   UserOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { ReactElement } from "react";
import { usePathname } from "next/navigation";

type TNavbar = {
   name: string | React.ReactNode;
   link: string;
   icon?: ReactElement;
};

const Navbar = () => {
   const user = false;

   const pathname = usePathname();

   const [drawerVisible, setDrawerVisible] = useState(false);

   const showDrawer = () => setDrawerVisible(true);
   const hideDrawer = () => setDrawerVisible(false);

   const navbar: TNavbar[] = [
      { name: "Home", link: "/", icon: <HomeOutlined /> },
      { name: "Services", link: "/services", icon: <CustomerServiceOutlined /> },
      { name: "My Bookings", link: "/mybooking", icon: <ScheduleOutlined /> },
      { name: "Doctors", link: "/doctors", icon: <IdcardOutlined /> },
      { name: "About", link: "/about", icon: <InfoCircleOutlined /> },
   ];

   const [activeRoute, setActiveRoute] = useState(pathname);

   if (!user) {
      navbar.push(
         { name: "Login", link: "/login", icon: <LockOutlined /> },
         { name: "Sign Up", link: "/sign-up", icon: <UserAddOutlined /> }
      );
   } else {
      navbar.push({ name: "Profile", link: "/profile", icon: <UserOutlined /> });
   }

   const items = navbar.map((nav) => ({
      key: nav.link, // Use `link` as the unique key
      label: <Link href={nav.link}>{nav.name}</Link>,
      icon: nav.icon,
   }));

   return (
      <Header
         style={{
            position: "sticky",
            top: 0,
            zIndex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",

            justifyContent: "space-between",

            padding: "0 16px", // Adjust padding for better responsiveness
         }}
      >
         {/* Logo */}
         <Link href="/">
            <Title level={2} style={{ color: "white", margin: 0 }}>
               Cure Hub
            </Title>
         </Link>

         {/* Hamburger Menu Button (Visible on mobile) */}
         <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={showDrawer}
            style={{ color: "white", fontSize: 24 }}
            className="menu-button"
         />

         {/* Desktop Menu (Hidden on mobile) */}
         <Menu
            theme="dark"
            mode="horizontal"
            items={items}
            onClick={(e) => setActiveRoute(e.key)}
            defaultSelectedKeys={[activeRoute]}
            className="desktop-menu"
            disabledOverflow
         />

         {/* Mobile Drawer */}
         <Drawer
            title="Menu"
            placement="right"
            onClose={hideDrawer}
            open={drawerVisible}
            style={{ padding: 0 }}
         >
            <Menu
               mode="vertical"
               defaultSelectedKeys={["/"]}
               items={items}
               onClick={hideDrawer} // Close drawer on menu item click
            />
         </Drawer>

         {/* Add Responsive Styles */}
         <style jsx global>{`
            .menu-button {
               display: none;
            }
            @media (max-width: 768px) {
               .menu-button {
                  display: block;
               }
               .desktop-menu {
                  display: none;
               }
            }
         `}</style>
      </Header>
   );
};

export default Navbar;
