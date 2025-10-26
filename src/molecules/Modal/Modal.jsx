import React from "react";
import { Modal } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const CustomModal = ({
  title,
  isModalOpen,
  handleOk,
  handleCancel,
  children,
  okText = "Submit",
  cancelText = "Cancel",
  className = "",
}) => {
  return (
    <Modal
      title={title}
      closeIcon={<CloseCircleOutlined />}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      okText={okText}
      cancelText={cancelText}
      width={520}
      className={"custom-modal" + (className ? ` ${className}` : "")}
    >
      {children}
    </Modal>
  );
};

export default CustomModal;
