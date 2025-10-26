import React, { useEffect, useState } from "react";
import CustomInput from "../../atoms/Input/Input";
import { CustomButton } from "../../atoms/Button/Button";
import { TableOutlined, UnorderedListOutlined } from "@ant-design/icons";
import CustomTabs from "../../atoms/Tabs/Tabs";
import useFetchData from "../../hooks/fetchDataHook";
import TableView from "./TableView";
import CardView from "./CardView";
import CreateEditUser from "./CreateEditUser";
import { useDispatch, useSelector } from "react-redux";
import { setUserList } from "../../redux/UsersListSlice";
import Loader from "../../atoms/Loader/Loader";
import { compareArrayOfObjects } from "../../utils/helpers";

const Users = () => {
  const { data: stateData = [], ...restData } = useSelector((state) => state.usersList.data);
  const { data: responseData, loading, error, status } = useFetchData("/users?page=1&per_page=50", {}, true);
  const { data = [] } = responseData || {};

  const [apiData, setApiData] = useState(stateData);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    if (responseData && stateData?.length === 0) {
      dispatch(setUserList(responseData));
    }
  }, [responseData, dispatch, stateData]);

  useEffect(() => {
    if (stateData?.length > 0 && !compareArrayOfObjects(stateData, apiData)) {
      setApiData(stateData);
    }
  }, [stateData, apiData]);

  const handleCreateUser = async (userData) => {
    dispatch(setUserList({ data: [...apiData, userData], ...restData }));
    // const response = await fetchAPI("/users", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(userData),
    // });
  };

  const handleEditUser = async (userData) => {
    console.log(userData, "___userData");
    dispatch(
      setUserList({
        data: apiData.map((user) => (user.id === selectedUser.id ? { ...user, ...userData } : user)),
        ...restData,
      })
    );
    // const response = await fetchAPI(`/users/${selectedUser.id}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(userData),
    // });
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  console.log("Users Data:", data, responseData, error, status);

  const handleCreateEditUser = (mode, user = null) => {
    if (mode === "create") {
      setSelectedUser(null);
      setModalTitle("Create New User");
      window.history.replaceState(null, "", "/users/create");
    } else if (mode === "edit" && user) {
      setSelectedUser(user);
      setModalTitle("Edit User");
      window.history.replaceState(null, "", `/users/edit/${user.id}`);
    } else if (mode === "delete" && user) {
      setSelectedUser(user);
      setModalTitle("Delete User");
    }
    setIsModalOpen(true);
  };

  const handleDeleteUser = () => {
    dispatch(
      setUserList({
        data: apiData.filter((user) => user.id !== selectedUser.id),
        ...restData,
      })
    );
  };

  const viewTypes = [
    {
      label: "Table",
      children: <TableView data={apiData} searchTerm={searchTerm} handleCreateEditUser={handleCreateEditUser} />,
      icon: <TableOutlined />,
    },
    {
      label: "Card",
      children: <CardView data={apiData} searchTerm={searchTerm} handleCreateEditUser={handleCreateEditUser} />,
      icon: <UnorderedListOutlined />,
    },
  ];

  return (
    <>
      <div className="users-page p-lg">
        <div className="flex-between align-center mb-md">
          <h5>Users</h5>
          <div className="flex-center">
            <CustomInput
              type="Search"
              placeholder="Search Users..."
              onChange={(e) => handleSearch(e.target.value)}
              value={searchTerm}
            />
            <CustomButton
              btnType="button"
              variant="primary"
              value="Create User"
              className="ml-sm"
              onClick={() => handleCreateEditUser("create")}
            ></CustomButton>
          </div>
        </div>
        <div className="m-md">{loading ? <Loader /> : <CustomTabs list={viewTypes} />}</div>
      </div>
      <CreateEditUser
        isModalOpen={isModalOpen}
        modalTitle={modalTitle}
        handleCancel={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
          window.history.replaceState(null, "", "/users");
        }}
        handleSubmit={
          modalTitle === "Delete User" ? handleDeleteUser : selectedUser ? handleEditUser : handleCreateUser
        }
        userData={selectedUser}
      />
    </>
  );
};

export default Users;
