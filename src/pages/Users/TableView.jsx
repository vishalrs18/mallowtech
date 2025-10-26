import React, { useMemo } from "react";
import CustomTable from "../../organisms/Table/Table";

const TableView = ({ data, searchTerm, handleCreateEditUser }) => {
  const modData = useMemo(() => {
    return structuredClone(data)?.map((i) => {
      return i;
    });
  }, [data]);

  const columns = useMemo(() => {
    const temp = Object.keys(modData[0] || {}).map((key) => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1),
      showColumn: key === "id" ? false : true,
    }));
    return temp.filter((col) => col.key !== "avatar");
  }, [modData]);

  return (
    <CustomTable
      data={modData}
      columns={columns}
      searchTerm={searchTerm}
      onDelete={handleCreateEditUser}
      onEdit={handleCreateEditUser}
    />
  );
};

export default TableView;
