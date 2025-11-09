"use client";
import { useState } from "react";
import { Heart, Location } from "iconsax-react";
import { GoShareAndroid } from "react-icons/go";
import { IoIosBed } from "react-icons/io";
import { BathTub } from "../../../public";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface HomecardProps {
  image: string | StaticImageData;
  title: string;
  price: string;
  location: string;
  bedRooms: string;
  bathRooms: string;
  isFavourite: boolean;
  seller: string;
  sellerImage: string | StaticImageData;
  isReadytoMove: boolean;
  linkUrl?: string | any;
}

const Homecard: React.FC<HomecardProps> = ({
  image,
  title,
  price,
  location,
  bedRooms,
  bathRooms,
  isFavourite,
  seller,
  sellerImage,
  isReadytoMove,
  linkUrl,
}) => {
  const [isFav, setIsFav] = useState<boolean>(isFavourite);

  const handleFav = () => {
    setIsFav(!isFav);
  };
  return (
    <div className="homecard__container">
      <div className="homecard__image">
        <Image src={image} alt="home image" />
        {isReadytoMove && (
          <div className="homecard__image-badge">
            <p>Ready to move</p>
          </div>
        )}
      </div>
      <div className="homecard__body">
        <Link href={linkUrl}>
          <h2>{title}</h2>
        </Link>
        <h3>{price}</h3>
        <div className="homecard__location">
          <Location size="16" />
          <p>{location}</p>
        </div>
        <div className="homecard__features">
          <div className="homecard__feature-item">
            <IoIosBed size="16" />
            <p>{bedRooms}</p>
          </div>
          <div className="homecard__feature-item">
            <Image src={BathTub} alt="bath tub" />
            <p>{bathRooms}</p>
          </div>
        </div>
      </div>
      <hr />
      <div className="homecard__footer">
        <div className="homecard__footer-items">
          <Image
            src={sellerImage}
            alt="seller image"
            width={24}
            height={24}
            style={{
              borderRadius: "50%",
            }}
          />
          <p>{seller}</p>
        </div>
        <div className="homecard__footer-items">
          <GoShareAndroid size="16" color="#024959" />
          {isFav ? (
            <Heart
              size="16"
              cursor="pointer"
              onClick={handleFav}
              variant="Bold"
              color="#AE0000"
            />
          ) : (
            <Heart size="16" cursor="pointer" onClick={handleFav} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Homecard;
