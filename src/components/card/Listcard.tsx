"use client";
import { Location, Eye, Edit2 } from "iconsax-react";
import { IoIosBed } from "react-icons/io";
import { BathTub } from "../../../public";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface ListcardProps {
  image: string | StaticImageData;
  title: string;
  price: string;
  location: string;
  bedRooms: string;
  bathRooms: string;
  isReadytoMove: boolean;
  viewUrl?: string | any;
  editUrl?: string | any;
}

const ListCard: React.FC<ListcardProps> = ({
  image,
  title,
  price,
  location,
  bedRooms,
  bathRooms,
  viewUrl,
  editUrl,
  isReadytoMove,
}) => {
  return (
    <div className="listcard__container">
      <div className="listcard__image">
        <Image src={image} alt="list image" />
        {isReadytoMove && (
          <div className="listcard__image-badge">
            <p>Ready to move</p>
          </div>
        )}
      </div>
      <div className="listcard__body">
        <h2>{title}</h2>
        <h3>{price}</h3>
        <div className="listcard__location">
          <Location size="16" />
          <p>{location}</p>
        </div>
        <div className="listcard__features">
          <div className="listcard__feature-item">
            <IoIosBed size="16" />
            <p>{bedRooms}</p>
          </div>
          <div className="listcard__feature-item">
            <Image src={BathTub} alt="bath tub" />
            <p>{bathRooms}</p>
          </div>
        </div>
      </div>
      <hr />
      <div className="listcard__footer">
        <Link href={viewUrl}>
          <Eye size="16" color="#024959" variant="Bold" />
          View
        </Link>
        <Link href={editUrl}>
          <Edit2 size="16" color="#024959" variant="Bold" />
          Edit
        </Link>
      </div>
    </div>
  );
};

export default ListCard;
