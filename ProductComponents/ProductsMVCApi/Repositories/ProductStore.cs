using System.Text.Json;
using ProductsMVCApi.Models;

namespace ProductsMVCApi.Repositories;

public sealed class ProductStore
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true
    };

    private readonly string _filePath;
    private readonly string _directoryPath;

    public ProductStore(IWebHostEnvironment environment)
    {
        _directoryPath = Path.Combine(environment.ContentRootPath, "Data");
        _filePath = Path.Combine(_directoryPath, "products.json");
    }

    public List<Product> GetAll()
    {
        return Read();
    }

    public Product? GetById(int id)
    {
        var products = Read();
        return products.Find(product => product.Id == id);
    }

    public Product Create(ProductInput input)
    {
        var products = Read();
        var id = products.Count == 0 ? 1 : products.Max(product => product.Id) + 1;
        var product = new Product(id, input.Name.Trim(), input.Quantity, input.Price);
        products.Add(product);
        Write(products);
        return product;
    }

    public Product? Update(int id, ProductInput input)
    {
        var products = Read();
        var index = products.FindIndex(product => product.Id == id);
        if (index == -1)
        {
            return null;
        }

        var updatedProduct = new Product(id, input.Name.Trim(), input.Quantity, input.Price);
        products[index] = updatedProduct;
        Write(products);
        return updatedProduct;
    }

    public bool Delete(int id)
    {
        var products = Read();
        var removed = products.RemoveAll(product => product.Id == id) > 0;
        if (removed)
        {
            Write(products);
        }
        return removed;
    }

    private List<Product> Read()
    {
        if (!File.Exists(_filePath))
        {
            return [];
        }
        using var stream = File.OpenRead(_filePath);
        return JsonSerializer.Deserialize<List<Product>>(stream, JsonOptions) ?? [];
    }

    private void Write(List<Product> products)
    {
        var json = JsonSerializer.Serialize(products, JsonOptions);
        Directory.CreateDirectory(_directoryPath);
        File.WriteAllText(_filePath, json);
    }
}