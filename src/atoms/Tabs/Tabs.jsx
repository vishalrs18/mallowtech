import { Tabs } from "antd";
import React, { isValidElement } from "react";

const CustomTabs = ({ list, children }) => {
  return (
    <Tabs
      items={list.map((item, i) => {
        const id = String(i + 1);
        return {
          key: id,
          label: item.label,
          children: children ? children : item.children ? item.children : null,
          icon: item.icon ? isValidElement(item.icon) ? item.icon : <item.icon /> : null,
        };
      })}
    />
  );
};

export default CustomTabs;
