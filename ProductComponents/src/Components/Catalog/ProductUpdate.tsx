import { useState } from 'react';
import ProductService from '../../Services/ProductService';

function ProductUpdate() {

    const [id, setId] = useState<number>(0);
    const [name, setName] = useState("");
    const [price, setPrice] = useState<number>(0);
    const [quantity, setQuantity] = useState<number>(0);
    const [message, setMessage] = useState("");

    const updateProduct = () => {

        const product = {
            name: name,
            price: price,
            quantity: quantity
        };

        ProductService.updateProduct(id, product)
            .then(data => {
                console.log("Product Updated:", data);
                setMessage("Product Updated Successfully!");
            })
            .catch(error => {
                console.error(error);
                setMessage("Error updating product");
            });
    };

    return (
        <div>
            <br />
            <h2>Update Product</h2>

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

            <label>Quantity:</label>
            <br />
            <input
                type="number"
                placeholder="Enter Quantity"
                value={quantity === 0 ? "" : quantity}
                onChange={e => setQuantity(Number(e.target.value))}
            />

            <br /><br />

            <label>Price:</label>
            <br />
            <input
                type="number"
                placeholder="Enter Price"
                value={price === 0 ? "" : price}
                onChange={e => setPrice(Number(e.target.value))}
            />

            <br /><br />
            <button onClick={updateProduct}>Update Product</button>
            <br /><br />
            <p>{message}</p>
        </div>
    );
}

export default ProductUpdate;