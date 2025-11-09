"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import Link from "next/link";
import Image from "next/image";
import { AdminuserAvatar, ListImage } from "../../../../public";
import { Sms, Call } from "iconsax-react";
import { useState } from "react";
import ListCard from "@/components/card/Listcard";

const UserDetail = () => {
  const [queryParam, setQueryParam] = useState<string>("bought");

  const navbuttons = [
    {
      name: "Properties Bought",
      queryParam: "bought",
    },
    {
      name: "Properties Sold",
      queryParam: "sold",
    },
  ];

  const handleNavButtonClick = (queryParam: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("type", queryParam);
    window.history.pushState({}, "", url.toString());
    setQueryParam(queryParam);
  };
  return (
    <DashboardLayout>
      <div className="userdetails__container">
        <Link href="/user" className="userdetails-btn">
          <button>Back</button>
        </Link>
        <div className="userdetails__header mt-[1.8rem]">
          <div className="userdetails__header-top">
            <Image src={AdminuserAvatar} alt="user" />
            <h2>Bernard Goodluck</h2>
            <p>Buyer</p>
          </div>
          <div className="userdetails__header-bottom">
            <div className="userdetails__header-bottom-item">
              <div className="userdetails__header-bottom-item-left">
                <Sms width={28} color="#024959" />
              </div>
              <div className="userdetails__header-bottom-item-right">
                <h3>Email Address</h3>
                <p>venus.ali@gmail.com</p>
              </div>
            </div>
            <div className="userdetails__header-bottom-item">
              <div className="userdetails__header-bottom-item-left">
                <Call width={28} color="#024959" />
              </div>
              <div className="userdetails__header-bottom-item-right">
                <h3>Phone Number</h3>
                <p>09056490217</p>
              </div>
            </div>
          </div>
        </div>
        <div className="userdetails__home-items mt-10">
          <div className="userdetails__home-items-menu">
            {navbuttons.map((button) => (
              <button
                key={button.name}
                onClick={() => handleNavButtonClick(button.queryParam)}
                className={`userdetails__home__button ${
                  button.queryParam === queryParam ? "active" : ""
                }`}
              >
                {button.name}
              </button>
            ))}
          </div>
          <div className="userdetails__home-items-body mt-10">
            <ListCard
              image={ListImage}
              title="Luxurious Home"
              price="NGN 9540.99"
              location="23 Ikoyi, Lagos Nigeria."
              bedRooms="10 Bedrooms"
              bathRooms="12 Bathrooms"
              isReadytoMove={true}
              viewUrl={`/home/details/${1}`}
              editUrl={`/home/edit/${1}`}
            />
            <ListCard
              image={ListImage}
              title="Luxurious Home"
              price="NGN 9540.99"
              location="23 Ikoyi, Lagos Nigeria."
              bedRooms="10 Bedrooms"
              bathRooms="12 Bathrooms"
              isReadytoMove={true}
              viewUrl={`/home/details/${1}`}
              editUrl={`/home/edit/${1}`}
            />
            <ListCard
              image={ListImage}
              title="Luxurious Home"
              price="NGN 9540.99"
              location="23 Ikoyi, Lagos Nigeria."
              bedRooms="10 Bedrooms"
              bathRooms="12 Bathrooms"
              isReadytoMove={false}
              viewUrl={`/home/details/${1}`}
              editUrl={`/home/edit/${1}`}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default UserDetail;
