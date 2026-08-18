import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllproducts } from '../redux/slices/productslice';
import Product from './Product';


function Productlist() {

    const dispatch = useDispatch();
    const { products } = useSelector((store) => store.product)
    console.log(products)

    useEffect(() => {
        dispatch(getAllproducts())
    }, [])
    return (
        <div className='flex-row' style={{ flexWrap: 'wrap', marginTop: '25px' }}>
            {
                products && products.map((product) => (
                    <Product key={product.id} product={product} />
                ))
            }
        </div>
    )
}

export default Productlist