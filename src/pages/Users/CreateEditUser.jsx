import React, { useState, useEffect } from "react";
import CustomModal from "../../molecules/Modal/Modal";
import { Input } from "antd";
import { InputValidation } from "../../utils/formValidation";
import { EMAIL_VALIDATE_REGEX, IMAGE_URL_REGEX, isEmptyObject } from "../../utils/helpers";
import "./_style.scss";

const CreateEditUser = ({ isModalOpen, handleCancel, handleSubmit, userData = null, modalTitle }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    profileImageLink: "",
  });
  const [errors, setErrors] = useState({});

  const validationRules = {
    firstName: {
      required: true,
      minLength: 2,
      msg: "First name is required (min 2 characters)",
    },
    lastName: {
      required: true,
      minLength: 2,
      msg: "Last name is required (min 2 characters)",
    },
    email: {
      required: true,
      regex: EMAIL_VALIDATE_REGEX,
      msg: "Please enter a valid email address",
    },
    profileImageLink: {
      required: false,
      regex: IMAGE_URL_REGEX,
      msg: "Please enter a valid URL",
    },
  };

  useEffect(() => {
    if (userData) {
      setFormData({
        firstName: userData.first_name || userData.firstName || "",
        lastName: userData.last_name || userData.lastName || "",
        email: userData.email || "",
        profileImageLink: userData.avatar || userData.profileImageLink || "",
      });
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        profileImageLink: "",
      });
    }
    setErrors({});
  }, [userData, isModalOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleFormSubmit = () => {
    const validationErrors = InputValidation(formData, validationRules);

    if (!isEmptyObject(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    // Convert to API format
    const submitData = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      avatar: formData.profileImageLink,
    };

    handleSubmit(submitData);
    handleModalCancel();
  };

  const handleModalCancel = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      profileImageLink: "",
    });
    setErrors({});
    handleCancel();
  };

  return (
    <CustomModal
      title={modalTitle}
      isModalOpen={isModalOpen}
      handleCancel={handleModalCancel}
      handleOk={handleFormSubmit}
      className={"create-edit-user-modal" + (modalTitle === "Delete User" ? " delete-user-modal" : "")}
    >
      <div className="create-edit-user-form">
        {modalTitle === "Delete User" ? (
          <p>
            Are you sure you want to delete this user,{" "}
            <strong>
              {userData?.first_name} {userData?.last_name}
            </strong>
            ?
          </p>
        ) : (
          <>
            <div className="form-group">
              <label className="form-label">
                <span className="required">* </span>First Name
              </label>
              <Input
                placeholder="Please enter first name"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                status={errors.firstName ? "error" : ""}
                className="form-input"
              />
              {errors.firstName && <div className="error-message">{errors.firstName}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="required">* </span>Last Name
              </label>
              <Input
                placeholder="Please enter last name"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                status={errors.lastName ? "error" : ""}
                className="form-input"
              />
              {errors.lastName && <div className="error-message">{errors.lastName}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="required">* </span>Email
              </label>
              <Input
                placeholder="Please enter email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                status={errors.email ? "error" : ""}
                className="form-input"
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="required">* </span>Profile Image Link
              </label>
              <Input
                placeholder="Please enter profile image link"
                value={formData.profileImageLink}
                onChange={(e) => handleInputChange("profileImageLink", e.target.value)}
                status={errors.profileImageLink ? "error" : ""}
                className="form-input"
              />
              {errors.profileImageLink && <div className="error-message">{errors.profileImageLink}</div>}
            </div>
          </>
        )}
      </div>
    </CustomModal>
  );
};

export default CreateEditUser;
