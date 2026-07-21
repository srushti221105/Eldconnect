import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "../pages/RoleSelection";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
      </Routes>
    </BrowserRouter>
  );
}