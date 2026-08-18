import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { setselectedproducts } from '../redux/slices/productslice';
// 1. ADIM: Sepet aksiyonunu import et (Dosya yolunu kendine göre kontrol et kanka)
import { addTobasket } from '../redux/slices/basketslice';
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";

function ProductDetails() {
    const { id } = useParams();
    const { products, selectedproducts } = useSelector((store) => store.product)
    const { price, image, title, description } = selectedproducts || {};

    const dispatch = useDispatch();
    const [count, setcount] = useState(0);

    const increment = () => setcount(count + 1);
    const decrement = () => {
        if (count > 0) setcount(count - 1);
    };

    // 2. ADIM: Fonksiyon ismini değiştirdik ki aksiyon ismiyle karışmasın
    const handleAddToBasket = () => {
        if (count === 0) {
            alert("Lütfen en az 1 adet seçiniz!");
            return;
        }

        const payload = {
            id,
            price,
            image,
            title,
            description,
            count
        }
        // 3. ADIM: Import ettiğimiz aksiyonu dispatch ediyoruz
        dispatch(addTobasket(payload));
    }

    useEffect(() => {
        if (products && products.length > 0) {
            const product = products.find((p) => p.id == id);
            if (product) {
                dispatch(setselectedproducts(product));
            }
        }
    }, [id, products, dispatch]);

    return (
        <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'row', gap: '40px', justifyContent: 'center' }}>
            <div>
                <img src={image} height={500} width={300} alt={title} />
            </div>
            <div style={{ maxWidth: '500px' }}>
                <h2 style={{ fontFamily: 'arial' }}>{title}</h2>
                <p style={{ fontSize: '18px', color: '#444' }}>{description}</p>
                <h1 style={{ color: 'rgb(91, 4, 49)', fontSize: '50px' }}>{price} TL</h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CiCirclePlus onClick={increment} style={{ fontSize: '40px', cursor: 'pointer' }} />
                    <span style={{ fontSize: '30px' }}>{count}</span>
                    <CiCircleMinus onClick={decrement} style={{ fontSize: '40px', cursor: 'pointer' }} />
                </div>

                <div>
                    <button
                        onClick={handleAddToBasket} // Fonksiyon ismini burada da güncelledik
                        style={{
                            marginTop: '25px',
                            border: 'none',
                            padding: '12px 25px',
                            backgroundColor: 'rgb(91, 4, 49)',
                            color: 'white',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}>Sepete Ekle</button>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;