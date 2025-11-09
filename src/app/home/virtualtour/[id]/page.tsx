"use client";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useParams } from "next/navigation";
import Homenav from "@/components/navigation/homenav/Homenav";
import { panoview, SampleVideo, SampleVideo2 } from "../../../../../public";
import Image from "next/image";
import { Video } from "iconsax-react";

const HomeVirtualTour = () => {
  const { id } = useParams();
  return (
    <DashboardLayout>
      <div className="App-home-details">
        <div className="App-home-details__navigation">
          <Homenav id={id as string} />
        </div>
        <div className="App-home-panoview">
          <div className="panoview-item">
            <div className="pano">
              <Image
                src={panoview}
                alt="panoview"
                width={30}
                height={30}
                className="panoview-item"
              />{" "}
              <h2>360 Degree Virtual Tour</h2>
            </div>
            <div className="virtual-video">
              <Image src={SampleVideo} alt="video" />
            </div>
          </div>
          <div className="panoview-item">
            <div className="pano">
              <Video variant="Bold" color="#024959" />
              <h2>Video</h2>
            </div>
            <div className="virtual-video">
              <Image src={SampleVideo2} alt="video" />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HomeVirtualTour;
