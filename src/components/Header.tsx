import "../style/Header.css";
import "antd/dist/reset.css";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { logout } from "../service/authenticationService";
import { Avatar, Dropdown, MenuProps } from "antd";
import { LogoutOutlined, UserOutlined } from "@ant-design/icons";

const getTokenPayload = (): { username: string } | null => {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};
const Header = () => {
  const payload = getTokenPayload();
  const isAuthenticated = payload !== null;
  const username = payload?.username ?? "User";
  const navigate = useNavigate();
  const storeLogout = useAuthStore((state) => state.logout);
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error: any) {
    } finally {
      storeLogout();
      navigate("/login");
    }
  };

  const items: MenuProps["items"] = [
    {
      key: "username",
      label: <span style={{ fontWeight: 600, color: "#555" }}>{username}</span>,
      disabled: true,
    },
    { type: "divider" },
    {
      key: "logout",
      label: "Çıkış Yap",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
  ];
  return (
    <header className="main-header">
      <div className="title">
        <h2>| CHEF MIND |</h2>
      </div>
      {isAuthenticated && (
        <Dropdown
          menu={{ items }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <Avatar
            icon={<UserOutlined />}
            style={{ cursor: "pointer", marginRight: "50px" }}
            size="large"
          />
        </Dropdown>
      )}
    </header>
  );
};

export default Header;
