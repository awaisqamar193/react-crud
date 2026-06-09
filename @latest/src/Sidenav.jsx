import React from 'react'
import {Link} from 'react-router-dom'
import { Apple, ShoppingBag, ShoppingCart } from 'lucide-react'

function Sidenav() {
  return (
    <>

<ul className='list-unstyled mt-5'>
    <li><Link to={"/"} className='text-decoration-none text-black'><Apple className='me-2' /> Dashboard</Link></li>
    <li className='my-2'><Link to={"/products"}  className='text-decoration-none text-black'><ShoppingBag className='me-2' /> Products</Link></li>
    <li><Link to={"/createproducts"}  className='text-decoration-none text-black'><ShoppingCart className='me-2' /> CreateProducts</Link></li>
    
</ul>




      
    </>
  )
}

export default Sidenav
