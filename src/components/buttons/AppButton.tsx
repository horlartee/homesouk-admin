interface AppButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({
  label,
  onClick,
  type,
  className,
  disabled,
}) => {
  return (
    <button
      className={`app-button ${className && className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default AppButton;
