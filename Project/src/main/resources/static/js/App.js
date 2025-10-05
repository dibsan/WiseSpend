import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

function App() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/products')
            .then(response => setProducts(response.data))
            .catch(console.error);
    }, []);

    const addProduct = (product) => {
        setProducts([...products, product]);
    };

    return (
        <div>
            <h1>Product Tracker</h1>
            <ProductForm onAdd={addProduct} />
            <ProductList products={products} />
        </div>
    );
}

export default App;
