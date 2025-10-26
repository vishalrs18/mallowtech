import React from "react";
import { Button } from "antd";
import { CustomTooltip } from "../Tooltip/Tooltip";

export const CustomButton = (props) => {
  if (props.icon && !props.value) {
    return (
      <CustomTooltip {...props}>
        <AntButton {...props} />
      </CustomTooltip>
    );
  }

  return <AntButton {...props} />;
};

const AntButton = (props) => {
  const { type = "primary", value = false, icon = false, onClick, btnType = "button", className } = props;
  return (
    <Button type={type} icon={icon} onClick={onClick} htmlType={btnType} className={"btn " + className}>
      {/* {icon ? icon : null} */}
      {value ? value : null}
    </Button>
  );
};

export default AntButton;
