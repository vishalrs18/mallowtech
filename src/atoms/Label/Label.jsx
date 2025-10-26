import { Form } from "antd";
import React from "react";

const Label = ({ children, rules, name, label }) => {
  return (
    <Form.Item name={name} label={label} rules={rules ?? []}>
      {children}
    </Form.Item>
  );
};

export default Label;
