import React from 'react'

// Sabit ürün verilerimiz (Data)
const products = [
    {
        id: "1",
        name: "bilgisayar",
        price: 50.000
    },
    {
        id: "2",
        name: "telefon",
        price: 20.000
    },
    {
        id: "3",
        name: "televizyon",
        price: 14.000
    }
]

function Product() {
    return (
        <div>
            {
                // products dizisi varsa ve içi doluysa map ile dönüyoruz
                products && products.map((product) => {
                    // DİKKAT: map fonksiyonu içerisinde mutlaka 'return' kullanmalısın!
                    // Aksi halde ekranda hiçbir şey görünmez.
                    return (
                        <div key={product.id} style={{ border: '1px solid black', margin: '10px' }}>
                            <h3>Ürün: {product.name}</h3>
                            <p>Fiyat: {product.price} TL</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Product