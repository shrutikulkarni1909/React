import { useState } from 'react';
import { BrowserRouter, Link } from 'react-router-dom';
import './App.css'
import AppRoutes from './AppRoutes';


function App() {

  return (
    <BrowserRouter>
      <nav aria-label="Main navigation">
        <Link to="/products">ProductsAPI</Link>{' | '} <Link to="/insert-product">Insert Product</Link>{' | '} <Link to="/update-product">Update Product</Link>{' | '} <Link to="/delete-product">Delete Product</Link>

      </nav>

      <AppRoutes />
    </BrowserRouter>
  )
}

export default App