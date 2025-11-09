"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface HomenavProps {
  id?: string | number;
}

const Homenav: React.FC<HomenavProps> = ({ id }) => {
  const [isDetails, setIsDetails] = useState(false);
  const [isVirtualTour, setIsVirtualTour] = useState(false);

  useEffect(() => {
    const url = window.location.href;
    setIsDetails(url.includes("details"));
    setIsVirtualTour(url.includes("virtualtour"));
  }, []);

  return (
    <>
      <div className="App-home-details-button">
        <button onClick={() => window.history.back()}>Back</button>
      </div>
      <div className="homenav">
        <Link
          href={`/home/details/${id}`}
          className={`homenav__link ${isDetails ? "active" : ""}`}
        >
          Details
        </Link>
        <Link
          href={`/home/virtualtour/${id}`}
          className={`homenav__link ${isVirtualTour ? "active" : ""}`}
        >
          360 Virtual Tour
        </Link>
      </div>
    </>
  );
};

export default Homenav;
