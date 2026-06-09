import React, { useState } from 'react'
import Sidenav from './Sidenav'
import axios from 'axios'
import { toast, ToastContainer, Flip } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function CreateProducts() {

    const [productname, setProductname] = useState("")
    const [productimage, setProductimage] = useState("")
    const [productprice, setProductPrice] = useState("")
    const [productdesc, setProductdesc] = useState("")
    const [isloading, setIsloading] = useState(false)

    const notify = () => toast('product successfully created');

    const navigate = useNavigate();

    const producthandler = (e) => {
        e.preventDefault();

    }

    const handleproducts = () => {
        setIsloading(true)
        axios.post("https://6a0c4dc15aa893e1015b6fd6.mockapi.io/products", {
            name: productname,
            image: productimage,
            price: productprice,
            description: productdesc


        })
            .then((res) => {
                console.log(res.data)
                notify();
                navigate("/products")

            })



            .catch((err) => {
                console.log(err)

            })
            .finally(() => {
                setIsloading(false)

            })

    }








    return (
        <>
            <div className='row'>
                <div className='col-md-2'>
                    <Sidenav />


                </div>
                <div className='col-md-10'>
                    <div className='mt-4'>

                        <>
                            <h3>All store products</h3>
                            <form action="" onSubmit={producthandler} className='w-50'>

                                <div className="mb-3">
                                    <label htmlFor="product-name" className="form-label">
                                        product name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="product-name"
                                        value={productname}
                                        placeholder="product name"
                                        onChange={(e) => { setProductname(e.target.value) }}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="product-image" className="form-label">
                                        product image
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="product-image"
                                        value={productimage}
                                        placeholder="product image"
                                        onChange={(e) => { setProductimage(e.target.value) }}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="product-price" className="form-label">
                                        product price
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="product-price"
                                        value={productprice}
                                        placeholder="product price"
                                        onChange={(e) => { setProductPrice(e.target.value) }}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="product description" className="form-label">
                                        product description
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="product description"
                                        value={productdesc}
                                        rows={3}
                                        onChange={(e) => { setProductdesc(e.target.value) }}
                                    />
                                </div>

                                <div className="mb-3">
                                    <button class="btn btn-primary" type="submit" onClick={handleproducts} disabled = { (isloading == true) ? true : false} >
                                        {

                                            (isloading == true) ? (<>

                                                <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                                <span role="status">Loading...</span>


                                            </>) : "create products"




                                         }
                                    </button>



                                </div>

                            </form>

                            <ToastContainer
                                position="top-center"
                                autoClose={1000}
                                hideProgressBar={false}
                                newestOnTop={false}
                                closeOnClick={false}
                                rtl={false}
                                pauseOnFocusLoss
                                draggable
                                pauseOnHover
                                theme="dark"
                                transition={Flip}
                            />



                        </>


                    </div>

                </div>

            </div>










        </>
    )
}

export default CreateProducts
