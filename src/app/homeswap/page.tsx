"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import Script from "next/script";

const HomeSwap = () => {
  return (
    <DashboardLayout>
      <div className="App-homeswap__container">
        <div className="App-home__comingsoon">
          <iframe
            src="https://lottie.host/embed/6b3da21b-cc9b-47c1-938e-83f85b5dc9ce/ycqUZCgQbr.json"
            width="220"
            height="220"
          ></iframe>
          <h3>Coming soon...</h3>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HomeSwap;
