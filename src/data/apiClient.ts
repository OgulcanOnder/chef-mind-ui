import axios from "axios";
import { notification } from "antd";
import { useAuthStore } from "../store/useAuthStore";
import { navigate } from "../service/navigationService";

const axiosInstance = axios.create({
  baseURL: "http://localhost:9090/api/v1",
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/auth/login")) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        useAuthStore.getState().logout();
        const currentPath = window.location.pathname;
        navigate("/login", { state: currentPath !== "/login" ? { from: currentPath } : undefined });
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(
          `${axiosInstance.defaults.baseURL}/auth/refresh`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          },
        );
        const { newAccessToken, newRefreshToken } = response.data;
        useAuthStore.getState().login(newAccessToken, newRefreshToken);
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Refresh Failed:", refreshError);
        useAuthStore.getState().logout();
        navigate("/login");

        return Promise.reject(refreshError);
      }
    }
    const status = error.response?.status;

    if (!error.response) {
      navigate("/500");
      return Promise.reject(error);
    }

    if (status === 403) {
      navigate("/403");
      return Promise.reject(error);
    }
    if (status === 500) {
      navigate("/500");
      return Promise.reject(error);
    }
    const isLoginRequest = originalRequest.url.includes("/auth/login");
    const backendMessage = error.response?.data?.message;
    const messages: Record<number, string> = {
      400: "Geçersiz istek.",
      401: isLoginRequest ? "E-posta veya parola hatalı." : "Oturum süreniz doldu.",
      403: "Bu işlem için yetkiniz yok.",
      404: "İstenen kaynak bulunamadı.",
      500: "Sunucu hatası, lütfen tekrar deneyin.",
    };
    notification.error({
      title: "Hata",
      description: messages[status] ?? backendMessage ?? "Beklenmeyen bir hata oluştu.",
      placement: "topRight",
      duration: 3,
    });
    console.error("[Response Error]", {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message,
    });
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.request.use(
  (request) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
    return request;
  },
  (error) => {
    notification.error({
      title: "Hata",
      description: "İstek Gönderilemedi",
      placement: "topRight",
      duration: 3,
    });
    console.error("[Request Error]", {
      url: error.config?.url,
      message: error.message,
    });
    return Promise.reject(error);
  },
);

export default axiosInstance;
