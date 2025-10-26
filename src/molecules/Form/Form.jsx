import React from "react";
import { Form } from "antd";

const CustomForm = ({ initialValues, onFinish, name, children }) => {
  return (
    <Form name={`form-${name}`} initialValues={initialValues} onFinish={onFinish}>
        {children}
    </Form>
  );
};

export default CustomForm;
