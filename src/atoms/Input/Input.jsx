import { Input as AntInput } from "antd";
import React, { useId } from "react";

const CustomInput = ({
  status,
  placeholder,
  variant,
  type,
  className,
  value,
  onChange,
  prefix,
  errorMessage,
  onSearch,
}) => {
  const Input = AntInput[type] || AntInput;
  const id = useId();
  let additionalProps = {};
  if (type === "Search") {
    additionalProps = {
      ...additionalProps,
      onSearch: onSearch,
    };
  }
  return (
    <div className="input-wrapper">
      <Input
        id={id}
        value={value}
        onChange={onChange}
        status={status}
        placeholder={placeholder}
        variant={variant}
        className={className}
        {...(prefix && { prefix })}
        {...additionalProps}
      />
      {status === "error" && <p className="error-message">{errorMessage}</p>}
    </div>
  );
};

export default CustomInput;
