import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import Counter from './Components/Catalog/Counter'; 
import ProductList from './Components/Catalog/ProductsList';
import ProductInsert from './Components/Catalog/ProductInsert';
import ProductUpdate from './Components/Catalog/ProductUpdate';
import ProductDelete from './Components/Catalog/ProductDelete';



function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register />} />
      <Route path="/counter" element={<Counter />} />
      <Route path="/products" element={<ProductList/>}/>
        <Route path="/insert-product" element={<ProductInsert />} />
        <Route path="/update-product" element={<ProductUpdate/>}/>
        <Route path="/delete-product" element={<ProductDelete/>}/>   
    </Routes>
  );
}

export default AppRoutes;