import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const ForbiddenPage = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="403"
      subTitle="Bu sayfaya erişim yetkin yok."
      extra={
        <Button
          type="primary"
          onClick={() => navigate("/login")}
        >
          Ana Sayfaya Dön
        </Button>
      }
    />
  );
};

export default ForbiddenPage;
