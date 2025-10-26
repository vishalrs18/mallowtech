import React from "react";
import { Tooltip } from "antd";

export const CustomTooltip = (props) => {
  const { title, children } = props;
  return <Tooltip title={title}>{children}</Tooltip>;
};
