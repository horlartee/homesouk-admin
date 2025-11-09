"use client";
import { Progress } from "antd";

interface EnquirycardProps {
  title: string;
  count: number;
  strokeColor: string;
  cardBg: string;
}

const EnquiryCard = ({
  title,
  count,
  strokeColor,
  cardBg,
}: EnquirycardProps) => {
  return (
    <div className="enquirycard__container" style={{ background: cardBg }}>
      <div className="enquirycard__container-item">
        <h4>{title}</h4>
        <h2>{count}</h2>
      </div>
      <div className="enquirycard__container-item">
        <Progress strokeColor={strokeColor} showInfo={false} percent={count} />
      </div>
    </div>
  );
};

export default EnquiryCard;
