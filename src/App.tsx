import { Route, Routes } from "react-router-dom";
import Main from "./Layout/Main/MainLayout";
import { LoginPage } from "./pages/Auth/Login/LoginPage";
import { ChatScreen } from "./pages/Chat/ChatScreen";
import HomePage from "./pages/Home/HomePage";

import "./App.css";
import MainLayout from "./Layout/Main/MainLayout";

const App = () => {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatScreen />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
