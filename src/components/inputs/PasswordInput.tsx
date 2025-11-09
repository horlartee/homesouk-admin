import { IInput } from "./types";

const PasswordInput: React.FC<IInput> = ({ name, icon, error, ...rest }) => {
  return (
    <>
      <input
        {...rest}
        name={name}
        style={{ width: "100%", border: error ? "1px solid red" : "" }}
        className={`text-input ${rest.className}`}
      />
    </>
  );
};

export default PasswordInput;
