import React, { useMemo, useState } from "react";
import { CustomButton } from "../../atoms/Button/Button";
import "./_style.scss";

const CustomTable = ({
  data = [],
  columns = [],
  onEdit = () => {},
  onDelete = () => {},
  itemsPerPage = 5,
  showAvatar = true,
  searchTerm = "",
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(
    () =>
      data.filter((item) =>
        columns.some((column) => String(item[column.key]).toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    [data, searchTerm, columns]
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  console.log(columns, "__columns");

  return (
    <div className="custom-table">
      <div className="custom-table__wrapper">
        <table className="custom-table__table">
          <thead>
            <tr>
              {showAvatar && <th></th>}
              {columns.filter((column) => column.showColumn).map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
              {(onEdit || onDelete) && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, index) => (
              <tr key={index}>
                {showAvatar && (
                  <td>
                    <img src={row.avatar} alt={row[columns[0]?.key]} className="custom-table__avatar" />
                  </td>
                )}
                {columns.filter((column) => column.showColumn).map((column) => {
                  if (column.label === "Avatar") return null;
                  return (
                    <td key={column.key} className={column.className || ""}>
                      {column.render ? column.render(row[column.key], row) : row[column.key]}
                    </td>
                  );
                })}
                {(onEdit || onDelete) && (
                  <td className="custom-table__action-cell">
                    {onEdit && (
                      <CustomButton
                        className="custom-table__btn custom-table__btn--edit"
                        onClick={() => onEdit("edit", row)}
                        value="Edit"
                        type="default"
                      />
                    )}
                    {onDelete && (
                      <CustomButton
                        className="custom-table__btn custom-table__btn--delete"
                        onClick={() => onDelete("delete", row)}
                        value="Delete"
                        type="default"
                      />
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="custom-table__pagination">
          <CustomButton
            className="custom-table__pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            value="<"
            type="default"
          />
          {[...Array(totalPages)].map((_, i) => (
            <CustomButton
              key={i}
              className={`custom-table__pagination-btn ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => handlePageChange(i + 1)}
              value={i + 1}
              type="default"
            />
          ))}
          <CustomButton
            className="custom-table__pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            value=">"
            type="default"
          />
        </div>
      )}
    </div>
  );
};

export default CustomTable;
