import { BrowserRouter as Router,Routes,Route,Navigate } from "react-router-dom";

import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./components/Cart";
import Products from "./components/Products";
import NotFound from "./components/NotFound";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route exact path="/login" element={<LoginForm/>}/>
        <Route exact path='/' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route exact path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
        <Route exact path="/products" element={<ProtectedRoute><Products/></ProtectedRoute>}/>
        <Route exact path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to='/not-found'/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
