import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="Aradığın sayfa bulunamadı."
      extra={
        <Button
          type="primary"
          onClick={() => navigate("/")}
        >
          Ana Sayfaya Dön
        </Button>
      }
    />
  );
};

export default NotFoundPage;
