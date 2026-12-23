
import { Link, Outlet } from 'react-router-dom';


function Products() {

  //rendering logic
  return (
    <>
    <div>
       <ol>
        <li>C++</li>
        <li>C#</li>
        <li>Java</li>
        <li>Python</li>
       </ol>

        <Link to="edit">Edit</Link> {' | '}
        <Link to="details">Details</Link> {' | '}
        <Link to="addtocart">Add To Cart</Link> {' | '}
      
    </div>
    <hr/>
    <p>Product Operations</p>
    <Outlet />
    </>
  )
}

export default Products;
