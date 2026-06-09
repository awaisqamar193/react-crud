import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Products from './Products'
import CreateProducts from './CreateProducts'
import { Flip, ToastContainer } from 'react-toastify'
import UpdateProducts from './assets/UpdateProducts'
import NotFoundPage from './NotFoundPage'

function App() {
  return (
    <>
      <div className='container'>
        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/createproducts" element={<CreateProducts />} />
          <Route path='/update/:id' element={<UpdateProducts />} />
          <Route path='*' element= {<NotFoundPage />} />


        </Routes>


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

      </div>




    </>
  )
}

export default App
