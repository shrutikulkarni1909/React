import { useState } from 'react';
import ProductsService from '../../Services/ProductService';

function ProductInsert() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState<number>(0);
    const [message, setMessage] = useState("");
    const [quantity, setQuantity] = useState<number>(0);


    const insertProduct = () => {

        const product = {
            name: name,
            price: price,
            quantity:quantity

        };

        ProductsService.insertProduct(product).then(data => {
                console.log("Product Added:", data);
                setMessage("Product Added Successfully!");
                setName("");
                setPrice(0);
            })
            .catch(error => {
                console.error(error);
                setMessage("Error inserting product");
            });
    };

    return (
        <div>
            <br />
            <h2>Insert Product</h2>
            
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

            <button onClick={insertProduct}>Insert Product </button>
            <br /><br />
            <p>{message}</p>
        </div>
    );
}

export default ProductInsert;