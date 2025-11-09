"use client";
import { FaCheck } from "react-icons/fa6";

interface PlanscardProps {
  amount: number;
  name: string;
  description: [] | string | any;
  onClick?: () => void;
  backgroundColor?: string;
  subType?: string;
}

const Planscard: React.FC<PlanscardProps> = ({
  amount,
  name,
  description,
  onClick,
  backgroundColor,
  subType,
}) => {
  return (
    <div
      className="planscard"
      style={{
        backgroundColor: backgroundColor,
      }}
    >
      <div className="planscard-body">
        <h6
          className={
            subType === "gold"
              ? "planscard-amount gold"
              : "planscard-amount platinum"
          }
        >
          {amount}
          <span>/month</span>
        </h6>
        <h5
          className={
            subType === "gold"
              ? "planscard-name gold"
              : "planscard-name platinum"
          }
        >
          {name}
        </h5>
        <div
          className={
            subType === "gold"
              ? "planscard-description gold"
              : "planscard-description platinum"
          }
        >
          {description &&
            description?.map((item: string, idx: number) => {
              return (
                <p key={idx}>
                  <span
                    style={{
                      backgroundColor:
                        subType === "gold" ? "#346C79" : "#e4faff",
                    }}
                  >
                    <FaCheck size={14} />
                  </span>
                  {item}
                </p>
              );
            })}
        </div>
        <div className="planscard-btn">
          <button
            className={
              subType === "gold"
                ? "planscard-button gold"
                : "planscard-button platinum"
            }
            onClick={onClick}
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Planscard;
