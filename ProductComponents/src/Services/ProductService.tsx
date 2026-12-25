class ProductsService {

    getAllProducts(): Promise<[]> {
        return fetch("http://localhost:5124/products")
            .then(response => {
                return response.json();
            });
    }

    insertProduct(product: { name: string; price: number }): Promise<any> {

        let payload = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        };

        return fetch("http://localhost:5124/products", payload)
            .then(response => response.json());
    }

    updateProduct(id: number, product: { name: string; price: number }): Promise<any> {

        return fetch(`http://localhost:5124/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to update product");
                }
                return response.json();
            });
    }
    deleteProduct(id: number): Promise<void> {
        return fetch(`http://localhost:5124/products/${id}`, {
            method: "DELETE"
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to delete product");
                }
            });
    }
}

export default new ProductsService();