import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const ServerErrorPage = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="500"
      title="500"
      subTitle="Sunucuda beklenmedik bir hata oluştu. Lütfen tekrar dene."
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

export default ServerErrorPage;
