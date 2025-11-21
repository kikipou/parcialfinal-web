import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FormLogin } from "./pages/login";
import { ProtectedRoutes } from "./components/ProtectedRoutes";
import ProductsList from "./pages/store";
import AdminCreateProduct from "./pages/create";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<FormLogin />} />
          <Route path="/store" element={<ProductsList />} />
          <Route
            path="/admin/create"
            element={
              <ProtectedRoutes>
                <AdminCreateProduct />
              </ProtectedRoutes>
            }
          />
          <Route path="/cart"/>
        </Routes>
      </Router>
    </>
  );
}


export default App;
