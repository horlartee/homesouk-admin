/* eslint-disable react/no-unescaped-entities */
"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import Homenav from "@/components/navigation/homenav/Homenav";
import { useParams } from "next/navigation";
import { Location, Car } from "iconsax-react";
import Image from "next/image";
import {
  Frame1,
  Frame2,
  Frame3,
  Frame4,
  Frame5,
  BathTub,
  MapView,
  Homeowner,
  HouseImage,
  ProfileImage,
  ContactView,
} from "../../../../../public";
import { IoIosBed } from "react-icons/io";
import { Icon } from "@iconify/react";
import Homecard from "@/components/card/Homecard";
const HomeDetails = () => {
  const { id } = useParams();

  return (
    <DashboardLayout>
      <div className="App-home-details">
        <div className="App-home-details__navigation">
          <Homenav id={id as string} />
        </div>
        <div className="App__home-details-body mt-[1rem]">
          <div className="App__home-details-header">
            <div className="App__home-details-title">
              <h2>Luxurious Home</h2>
              <p>
                <Location size="16" />
                23 Ikoyi, Lagos Nigeria.
              </p>
            </div>
            <h4>NGN 9540.99</h4>
          </div>
          <div className="mt-[1rem]">
            <div className="App__home-details-featured">
              <Image src={Frame2} alt="home image" />
            </div>
            <div className="mt-[1rem] App__home-details-featured-grids">
              <Image src={Frame1} alt="home image" />
              <Image src={Frame3} alt="home image" />
              <Image src={Frame4} alt="home image" />
              <Image src={Frame5} alt="home image" />
            </div>
          </div>
          <div className="mt-[1rem]">
            <div className="App__home-details-description">
              <div className="details-description">
                <h2>Description</h2>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book. It has survived not only five centuries, but
                  also the leap into electronic typesetting, remaining
                  essentially unchanged. It was popularised in the 1960s with
                  the release of Letraset sheets containing Lorem Ipsum
                  passages, and more recently with desktop publishing software
                  like Aldus PageMaker including versions of Lorem Ips
                </p>
              </div>
              <div className="details__boxes">
                <div className="details__boxes-items">
                  <h2>Overview</h2>
                  <p>Updated on: July 20, 2023</p>
                </div>
                <div className="details__boxes-items">
                  <h2>Bedroom</h2>
                  <p>
                    <IoIosBed size="20" />4
                  </p>
                </div>
                <div className="details__boxes-items">
                  <h2>Bathroom</h2>
                  <p>
                    <Image src={BathTub} alt="bath tub" width={20} />2
                  </p>
                </div>
                <div className="details__boxes-items">
                  <h2>Parking Space</h2>
                  <p>
                    <Car size="20" />2
                  </p>
                </div>
              </div>
              <div className="App__home-details-mapview">
                <h2>
                  <Icon icon="uiw:map" width={30} /> Map View
                </h2>
                <div className="details-mapview mt-[1rem]">
                  <Image src={MapView} alt="map view" />
                  <div className="details-mapview-content">
                    <h2>Address</h2>
                    <p>25, Abimbola Street, Oriokuta Estate Ikorodu Lagos.</p>
                    <button>
                      View on Map
                      <Icon icon="pajamas:long-arrow" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="App__home-details-owner mt-[2rem]">
            <div className="App__home-details-owner-card">
              <Image src={Homeowner} alt="home owner" className="mb-[2rem]" />
              <h2>Aliona Jaga</h2>
              <p>Property Broker</p>
            </div>
            <div className="App__home-details-owner-form">
              <div className="owner-contact-header">
                <Image src={ContactView} alt="contact view" />
                <div className="owner-contact-title">
                  <h2>Contact Developer</h2>
                  <p>
                    Contact the seller directly, no agents, no fees. Your direct
                    path to your dream home starts here!
                  </p>
                </div>
              </div>
              <div className="contact-owner-form mt-[1em]">
                <form>
                  <div className="contact-form-items">
                    <input type="text" placeholder="Full Name" required />
                    <input type="tel" placeholder="Phone Number" required />
                    <textarea
                      placeholder="Message"
                      required
                      draggable={false}
                    />
                    <button>Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="App__home-details-similar-listing mt-[2rem]">
            <h2 className="similar-title">Similar Listings</h2>
            <div className="similar-listings">
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/2"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/2"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/2"
              />
              <Homecard
                image={HouseImage}
                title="Luxurious Home"
                price="NGN 9540.99"
                location="23 Ikoyi, Lagos Nigeria."
                bedRooms="10 Bedrooms"
                bathRooms="12 Bathrooms"
                isFavourite={false}
                seller="Anita Jean"
                sellerImage={ProfileImage}
                isReadytoMove={false}
                linkUrl="/home/details/2"
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HomeDetails;
