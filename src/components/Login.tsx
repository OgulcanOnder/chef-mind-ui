import { Button, Form, Input } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { LoginRequest } from "../data/login";
import { login } from "../service/authenticationService";
import "../style/Login.css";
import { useAuthStore } from "../store/useAuthStore";

const LoginPage = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from ?? "/";
  const storeLogin = useAuthStore((state) => state.login);
  const onFinish = async (values: LoginRequest) => {
    try {
      const response = await login(values);
      storeLogin(response.accessToken, response.refreshToken);
      navigate(from, { replace: true });
    } catch (error: any) {}
  };
  return (
    <div className="login-page-main">
      <div className="login-form-main">
        <Form
          form={form}
          name="login"
          initialValues={{ remember: true }}
          className="register-form"
          onFinish={onFinish}
          layout="vertical"
        >
          <h3>Login</h3>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your Email!" },
              { type: "email", message: "Enter a valid email address" },
              { min: 5, message: "Email must be at least 5 characters" },
              { max: 254, message: "Email must be no more than 254 characters long" },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Email"
            />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please input your Password!" },
              { min: 8, message: "Password must be at least 8 characters" },
              { max: 255, message: "Password must be no more than 255 characters long" },
              { pattern: /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!*]).*$/, message: "Password must contain at least one digit, lowercase, uppercase, and special character" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              type="password"
              placeholder="Password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              block
              htmlType="submit"
              className="login-form-button"
            >
              Giriş Yap
            </Button>
            <span
              className="or-text"
              style={{ display: "block", marginTop: 14 }}
            >
              or{" "}
              <a
                href="/register"
                className="login-link-dark"
              >
                Register Now!
              </a>
            </span>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};
export default LoginPage;
