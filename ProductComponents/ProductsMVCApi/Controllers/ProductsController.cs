using Microsoft.AspNetCore.Mvc;
using ProductsMVCApi.Models;
using ProductMVCApi.Services;

namespace ProductMVCApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProductsController : ControllerBase
{
    private IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    // GET: /Products
    [HttpGet]
    public IActionResult GetAll()
    {
        List<Product> products = _productService.GetAllProducts();
        return Ok(products);
    }

    // GET: /Products/12
    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        Product? product = _productService.GetById(id);

        if (product == null)
            return NotFound();

        return Ok(product);
    }

    // POST: /Products
    [HttpPost]
    public IActionResult Create(Product product)
    {
        bool result = _productService.Create(product);

        if (result)
            return Ok(product);

        return BadRequest();
    }

    // PUT: /Products/12
    [HttpPut("{id}")]
    public IActionResult Update(int id, Product product)
    {
        bool result = _productService.Update(id, product);

        if (result)
            return Ok(product);

        return NotFound();
    }

    // DELETE: /Products/12
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        bool result = _productService.Delete(id);

        if (result)
            return Ok();

        return NotFound();
    }
}