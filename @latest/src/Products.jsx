import React, { useEffect, useState } from 'react'
import Sidenav from './Sidenav'
import axios from 'axios'
import { FilePenIcon, Trash } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';


function Products() {

    const [product, setProduct] = useState([])
    const [isloading, setIsloading] = useState(false)

    const deleteproduct = (id) => {
        axios.delete(`https://6a0c4dc15aa893e1015b6fd6.mockapi.io/products/${id}`)
            .then((response) => {
                console.log(response.data)

                handleproduct()

                    .catch((err) => {
                        console.log(err)
                    })


            })
    }

    const handleproduct = () => {
        setIsloading(true)
        axios.get("https://6a0c4dc15aa893e1015b6fd6.mockapi.io/products")
            .then((res) => {
                console.log(res.data)
                setProduct(res.data)
            })




            .finally(() => {
                setIsloading(false)
            })

    }
    useEffect(() => {
        handleproduct();
    }, []);








    return (
        <>
            <div className='row'>
                <div className='col-md-2'>
                    <Sidenav />

                </div>
                <div className='col-md-10'>

                    <div className='pt-4'>
                        <h3 className='mb-3'>All store products</h3>

                        {


                            (isloading == true) ? <div className="d-flex justify-content-center">
                                <div className="spinner-border" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div> : null




                        }



                        <table className="table table-striped table-bordered">

                            <thead>
                                <tr>
                                    <th>id</th>
                                    <th>name</th>
                                    <th>image</th>
                                    <th>price</th>
                                    <th>description</th>
                                    <th>actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    product.map((product) => {
                                        return (

                                            <>
                                                <tr key={product.id}>
                                                    <td>{product.id}</td>
                                                    <td>{product.name}</td>
                                                    <td><img src={product.image} width={40} /></td>
                                                    <td>{product.price}</td>
                                                    <td>{product.description}</td>
                                                    <Link to={`/update/${product.id}`} ><FilePenIcon size={30} /></Link>
                                                    <Trash onClick={() => { deleteproduct(product.id) }} size={34} color='red' />

                                                </tr>





                                            </>






                                        )

                                    })







                                }

                            </tbody>




                        </table>





                    </div>




                </div>

            </div>


        </>
    )
}

export default Products
