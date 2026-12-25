using ProductsMVCApi.Models;
using ProductsMVCApi.Repositories;

namespace ProductMVCApi.Services;

public class ProductService : IProductService
{
    private readonly ProductStore _productStore;

    public ProductService(ProductStore productStore)
    {
        _productStore = productStore;
    }

    public List<Product> GetAllProducts()
    {
        return _productStore.GetAll();
    }

    public Product? GetById(int id)
    {
        return _productStore.GetById(id);
    }

    public bool Create(Product product)
    {
        var createdProduct = _productStore.Create(new ProductInput
        {
            Name = product.Name,
            Quantity = product.Quantity,
            Price = product.Price
        });
        product.Id = createdProduct.Id;
        return true;
    }

    public bool Update(int id, Product product)
    {
        return _productStore.Update(id, new ProductInput
        {
            Name = product.Name,
            Quantity = product.Quantity,
            Price = product.Price
        }) is not null;
    }

    public bool Delete(int id)
    {
        return _productStore.Delete(id);
    }
}