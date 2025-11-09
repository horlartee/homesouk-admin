"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { AuthLogo, OnboardingBackground } from "../../public";
import { useRouter } from "next/navigation";
import Loader from "@/components/loader/Loader";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const homesouk = localStorage.getItem("homesouk_admin");
    const token = JSON.parse(homesouk as any);
    if (token) {
      router.push("/");
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="loader-component">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <div
        className="Auth__layout"
        style={{
          backgroundImage: `url(${OnboardingBackground.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
          height: "100%",
        }}
      >
        <div className="Auth__layout-container App__container">
          <div className="Auth__layout-logo">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Image src={AuthLogo} alt="Logo" />
            </a>
          </div>
          <div className="Auth__layout__container">{children}</div>
        </div>
      </div>
    </>
  );
};

export default AuthLayout;
