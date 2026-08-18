import React from 'react'

function Product(props) {
    return (
        <div>
            <div>Ürün Bilgileri</div>

            <div>
                <div>İsim:{props.ürünismi}</div>
                <div>Fiyat:{props.fiyat} TL</div>
            </div>
        </div>
    )
}

export default Product