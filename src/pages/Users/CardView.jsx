import React, { useMemo } from "react";
import Card from "../../molecules/Card/Card";
import "./_style.scss";
import { CustomButton } from "../../atoms/Button/Button";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const CardView = ({ data, handleCreateEditUser, searchTerm }) => {
  const filteredData = useMemo(() => {
    return (
      data?.filter(
        (item) =>
          item?.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item?.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item?.email.toLowerCase().includes(searchTerm.toLowerCase())
      ) ?? []
    );
  }, [data, searchTerm]);
  
  return (
    <div className="card-view-grid">
      {filteredData.map((item) => (
        <Card key={item.id} className="user-card text-center">
          <>
            <div className="user-card__avatar">
              <img src={item.avatar} alt={item.first_name + " " + item.last_name} />
            </div>
            <h5 className="user-card__name">{item.first_name + " " + item.last_name}</h5>
            <p className="user-card__email">{item.email}</p>
            <div className="user-card__actions">
              <CustomButton
                onClick={() => handleCreateEditUser("edit", item)}
                icon={<EditOutlined />}
                className="user-card__edit-btn"
              />
              <CustomButton
                onClick={() => handleCreateEditUser("delete", item)}
                icon={<DeleteOutlined />}
                className="user-card__delete-btn"
              />
            </div>
          </>
        </Card>
      ))}
    </div>
  );
};

export default CardView;
