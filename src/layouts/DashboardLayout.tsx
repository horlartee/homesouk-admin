"use client";
import AppPanel from "@/components/navigation/AppPanel";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Loader from "@/components/loader/Loader";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const router = useRouter();

  //prevent authenticated users from accessing the authenticated pages
  useEffect(() => {
    (async () => {
      const homesouk = localStorage.getItem("homesouk_admin");
      const token = JSON.parse(homesouk as any);
      if (token) {
        setIsAuthenticated(true);
      } else {
        router.push("/auth/login");
      }
    })();
  }, [router]);

  if (!isAuthenticated) {
    return (
      <div className="loading">
        <Loader />
      </div>
    );
  }

  return (
    <div className="App__dashboard-layout">
      <div className="App__dashboard-layout__panel">
        <AppPanel />
      </div>
      <div className="App__dashboard-layout__content">{children}</div>
    </div>
  );
};

export default DashboardLayout;
