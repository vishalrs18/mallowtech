import React, { use } from "react";
import { LoginOutlined, LogoutOutlined } from "@ant-design/icons";
import { Link, redirect, useLocation } from "react-router-dom";
import "./_style.scss";
import { useDispatch, useSelector } from "react-redux";
import { clearUserData } from "../../redux/userDataSlice";

const Header = ({ showNavigation = true }) => {
  const { pathname: path } = useLocation();
  const isActive = (link) => {
    return path === link ? "active" : "";
  };
  const user = useSelector((state) => state.userData);
  const dispatch = useDispatch();
  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(clearUserData());
    redirect("/auth");
  };
  return (
    <header className="header">
      <nav className="navbar p-lg">
        <div className="nav-content mr-lg ml-lg flex-between">
          <h3 className="logo">Mallow Tech</h3>
          {showNavigation && (
            <ul className="nav-links flex-center">
              <li>
                <Link to="/" className={"nav-link " + isActive("/")}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/users" className={"nav-link " + isActive("/users")}>
                  Users
                </Link>
              </li>
            </ul>
          )}
          <div className="user flex-center">
            {user?.token && user?.email ? (
              <>
                <p className="mb-0 text-sm font-medium">
                  {user?.username ?? <span className="mb-0 text-sm font-medium">Guest</span>}
                </p>
                <Link to="/auth?mode=login" onClick={handleLogout} className="flex-center">
                  <LogoutOutlined
                    style={{ cursor: "pointer", color: "#d43636", fontSize: "20px", marginLeft: "8px" }}
                  />
                </Link>
              </>
            ) : (
              <Link to="/auth?mode=login" className="flex-center">
                <LoginOutlined style={{ cursor: "pointer", color: "#4CAF50", fontSize: "20px", marginLeft: "8px" }} />
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
