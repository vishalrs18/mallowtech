import { Checkbox } from "antd";
import React from "react";

const CustomCheckbox = ({ checked, disabled = false, onChange, label, className }) => {
  return (
    <Checkbox className={"custom-checkbox " + className} checked={checked} disabled={disabled} onChange={onChange}>
      {label}
    </Checkbox>
  );
};

export default CustomCheckbox;
