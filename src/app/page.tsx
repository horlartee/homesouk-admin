"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import {
  Chart1,
  People,
  EmptyWallet,
  ChartSquare,
  ArrowDown2,
} from "iconsax-react";
import type { MenuProps } from "antd";
import { Dropdown } from "antd";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

export default function Home() {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
  };

  const items: MenuProps["items"] = [
    {
      label: <span>Last 30days</span>,
      key: "0",
    },
    {
      label: <span>Last 7days</span>,
      key: "1",
    },
    {
      label: <span>Today</span>,
      key: "2",
    },
  ];
  const cardStat = [
    {
      title: "Number of Buyers",
      icon: <Chart1 size={32} variant="Bold" />,
      count: 300,
    },
    {
      title: "Number of Developers",
      icon: <People size={32} variant="Bold" />,
      count: 300,
    },
    {
      title: "Number of Sales",
      icon: <ChartSquare size={32} variant="Bold" />,
      count: 300,
    },
    {
      title: "Total Revenue",
      icon: <EmptyWallet size={32} variant="Bold" />,
      count: 300,
      isMoney: true,
    },
  ];

  const labels = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Dataset 1",
        data: [33, 53, 85, 41, 44, 65, 25, 35, 41, 44, 65, 25],
        borderColor: "#2D4DBF",
        backgroundColor: "#2D4DBF",
      },
      {
        label: "Dataset 2",
        data: [23, 53, 85, 21, 34, 65, 85, 45, 20, 34, 65, 95],
        borderColor: "#20B15A",
        backgroundColor: "#20B15A",
      },
    ],
  };

  return (
    <DashboardLayout>
      <div className="App-home__container">
        <div className="App-home__container-top">
          {cardStat?.map((card, idx) => (
            <div className="App-home-cards" key={idx}>
              <div className="App-home-card-title">{card.icon}</div>
              <div className="App-home-card-body">
                <p>{card.title}</p>
                <h3>
                  {card?.isMoney && "NGN"} {card.count}
                </h3>
              </div>
            </div>
          ))}
        </div>
        <div className="App-home__container-bottom mt-[3rem]">
          <div className="App-home__container-bottom-header">
            <div className="App-home__container-bottom-item">
              <p>Revenue</p>
              <h2>₦250,000</h2>
              <h3>Total Money Generated</h3>
            </div>
            <div className="App-home__container-bottom-item">
              <Dropdown menu={{ items }} trigger={["click"]}>
                <p className="drop" role="button">
                  Filter{" "}
                  <ArrowDown2 variant="Bold" width={19} color="#AEAEAE" />
                </p>
              </Dropdown>
            </div>
          </div>
          <div className="App-home__container-bottom-charts mt-[1.3rem]">
            <Line options={options} data={data} className="chart-styles" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
