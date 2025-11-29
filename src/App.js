import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import List from "./components/List";
import Detail from "./components/Detail";
import Update from "./components/Update";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list" />} />
        <Route path="/list" element={<List />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/update/:id" element={<Update />} />
        <Route path="/update" element={<Update />} />
      </Routes>
    </BrowserRouter>
  );
}
