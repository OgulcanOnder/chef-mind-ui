import "./style/App.css";
import Header from "./components/Header";
import RecipeManager from "./components/RecipeManager";
import RegisterPage from "./components/Register";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import LoginPage from "./components/Login";
import { useEffect } from "react";
import { setNavigate } from "./service/navigationService";
import ProtectedRoute from "./components/ProtectedRoute";
import ForbiddenPage from "./pages/error/ForbiddenPage";
import ServerErrorPage from "./pages/error/ServerErrorPage";
import NotFoundPage from "./pages/error/NotFoundPage";

const NavigateInjector = () => {
  const nav = useNavigate();
  useEffect(() => {
    setNavigate(nav);
  }, [nav]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <NavigateInjector />
      <Header />
      <Routes>
        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={<RecipeManager />}
          />
        </Route>
        <Route
          path="/403"
          element={<ForbiddenPage />}
        />
        <Route
          path="/500"
          element={<ServerErrorPage />}
        />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
