import { useState } from 'react';
import ProductService from '../../Services/ProductService';

function ProductDelete() {

    const [id, setId] = useState<number>(0);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    

    const deleteProduct = () => {

        const product = {
            name: name,
         
        };

        ProductService.deleteProduct(id, product)
            .then(data => {
                console.log("Product Deleted:", data);
                setMessage("Product Deleted Successfully!");
            })
            .catch(error => {
                console.error(error);
                setMessage("Error deleting product");
            });
    };

    return (
        <div>
            <br />
            <h2>Delete Product</h2>

            <label>Product ID:</label>
            <br />
            <input
                type="number"
                placeholder="Enter Product ID"
                value={id === 0 ? "" : id}
                onChange={e => setId(Number(e.target.value))}
            />

            <br /><br />

            <label>Product Name:</label>
            <br />
            <input
                type="text"
                placeholder="Enter Product Name"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <br /><br />
            <button onClick={deleteProduct}>Delete Product</button>
            <br /><br />
            <p>{message}</p>
        </div>
    );
}

export default ProductDelete;