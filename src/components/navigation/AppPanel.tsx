"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { GreenLogo, ProfileImage } from "../../../public";
import {
  ArrowSwapVertical,
  ChartSquare,
  HambergerMenu,
  Home,
  InfoCircle,
  LogoutCurve,
  Notification,
  ProfileCircle,
  ReceiptItem,
  CloseCircle,
  Menu,
  Heart,
  People,
  Chart1,
} from "iconsax-react";
import SearchInput from "../inputs/SearchInput";
import MiniModal from "../modal/Minimodal";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/service/api.service";
import apiRoutes from "@/utils/apiRoutes";
import { notification } from "antd";
import { Icon } from "@iconify/react";

const AppPanel = () => {
  const [userid, setUserId] = useState(() => {
    const usertype = JSON.parse(
      localStorage.getItem("homesouk_admin") as string
    );
    return usertype.homesouk_id;
  });
  const [isTrue, setIsTrue] = useState(false);
  const [activeMenu, setActiveMenu] = useState<boolean>(false);
  const pathname = usePathname();
  const router = useRouter();

  const fetchUserProfile = async () => {
    try {
      const res = await axiosInstance.get(`${apiRoutes.profile}/${userid}`);
      return res.data;
    } catch (error: any) {
      notification.error({
        message: error,
      });
    }
  };

  const { data, isLoading } = useQuery(["profile"], () => fetchUserProfile(), {
    refetchOnWindowFocus: false,
  });

  const profile = data?.data;

  function getFirstName(fullName: string): string {
    const nameArray = fullName?.split(" ");
    const firstName = nameArray && nameArray[0];
    return firstName;
  }

  function getFirstLetter(fullName: string): string {
    const firstLetter = fullName?.charAt(0);
    return firstLetter;
  }

  const navLinks: {
    name: string;
    href: string;
    icon: string | React.ReactNode;
  }[] = [
    {
      name: "Dashboard",
      href: "/",
      icon: <HambergerMenu size="24" variant="Bold" />,
    },
    {
      name: "Users",
      href: "/user",
      icon: <People size="24" variant="Bold" />,
    },
    {
      name: "Listing Request",
      href: "/requests",
      icon: <Chart1 size="24" variant="Bold" />,
    },
    {
      name: "Home Swap",
      href: "/homeswap",
      icon: <ArrowSwapVertical size="24" variant="Bold" />,
    },
    {
      name: "Reset Password",
      href: "/passwordreset",
      icon: <ProfileCircle size="24" variant="Bold" />,
    },
    {
      name: "Manage Enquiries",
      href: "/enquiries",
      icon: <Icon icon="zondicons:question" width={20} />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("homesouk_admin");
    router.push("/auth/login");
  };

  const handleMenuBarClick = () => {
    setActiveMenu(!activeMenu);
  };

  return (
    <>
      <div className="App-panel">
        <div className="App-panel__container">
          <div className="App-panel__navigation">
            <div
              className={
                activeMenu
                  ? "App-panel__navigation__sidebar active"
                  : "App-panel__navigation__sidebar"
              }
            >
              <div className="App-panel-sidebar-header">
                <div className="App-panel-sidebar-logo mt-4">
                  <Image src={GreenLogo} alt="Homesouk Logo" />
                </div>
              </div>
              <div className="App-panel-links">
                {navLinks.map((link) => (
                  <Link
                    href={link.href}
                    key={link.href}
                    onClick={() => setActiveMenu(false)}
                  >
                    <span
                      className={`App-panel-link ${
                        pathname === link.href ? "active" : ""
                      }`}
                    >
                      <span className="App-panel-link__name">
                        {link.icon}
                        {link.name}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="App-panel__sidebar-footer mt-[3rem]">
                <p
                  role="button"
                  onClick={() => {
                    setActiveMenu(false);
                    setIsTrue(true);
                  }}
                >
                  <LogoutCurve size="24" color="#F44F4F" variant="Bold" />
                  Log Out
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="App-panel__navigation__topbar">
          <div className="App-panel__navigation-left"></div>
          <div className="App-panel__navigation-right">
            <div className="navigation__search">
              <SearchInput value="" onChange={(value) => console.log(value)} />
            </div>
            {/*  <Notification
              size="30"
              variant="Outline"
              role="button"
              onClick={() => router.push("/notification")}
            /> */}
            <p role="button" onClick={() => router.push("/profile")}>
              Admin
            </p>
            {profile?.image ? (
              <Image
                src={ProfileImage}
                alt="Profile Image"
                width={40}
                height={40}
                style={{
                  borderRadius: "50%",
                  cursor: "pointer",
                }}
              />
            ) : (
              <div className="app-panel-image-top" role="button">
                <h4>{getFirstLetter(profile?.fullName)}</h4>
              </div>
            )}

            <div className="App__panel-mobilenavigation">
              {activeMenu ? (
                <CloseCircle
                  size="26"
                  variant="Bold"
                  onClick={handleMenuBarClick}
                  color="#024959"
                  cursor="pointer"
                />
              ) : (
                <Menu
                  size="26"
                  variant="Bold"
                  onClick={handleMenuBarClick}
                  color="#024959"
                  cursor="pointer"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <MiniModal
        visible={isTrue}
        onCanel={() => setIsTrue(false)}
        closable={true}
      >
        <div className="App__logoutmodal">
          <h1>Are you sure you want to log out?</h1>
          <div className="logoutbuttons">
            <button onClick={handleLogout}>Yes</button>
            <button onClick={() => setIsTrue(false)}>No</button>
          </div>
        </div>
      </MiniModal>
    </>
  );
};

export default AppPanel;
