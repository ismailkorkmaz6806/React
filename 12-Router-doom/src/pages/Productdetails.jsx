import React from 'react'
// URL'deki dinamik parametreleri (örneğin: /product-details/5'teki '5' değeri) 
// okumamızı sağlayan hook'u içe aktarıyoruz.
import { useParams } from 'react-router-dom'
// Elimizdeki tüm ürünlerin listesini içeren veri dosyasını alıyoruz.
import { products } from '../data/products';
// Ürün bilgilerini görselleştirmek için daha önce yazdığımız Product bileşenini kullanıyoruz.
import Product from './Product';

function Productdetails() {
    // useParams() ile URL'deki ":id" değerini alıyoruz. 
    // Route tanımlarken hangi ismi verdiysen (genelde :id olur) onu buraya yazarsın.
    const { id } = useParams();

    return (
        <div>
            <h1>Ürün Detayları</h1>
            <hr />
            {
                // 1. Önce 'products' dizisi var mı (null/undefined değil mi) diye kontrol ediyoruz.
                // 2. Ardından tüm ürünleri 'map' ile dönüyoruz.
                products && products.map((product) => {
                    // Eğer mevcut ürünün ID'si, URL'den gelen ID ile eşleşiyorsa;
                    // (Not: == kullanımı tip farkı olsa bile eşleştirir, string '5' ile number 5 gibi)
                    if (product.id == id) {
                        // Eşleşen ürünü ekrana basmak için Product bileşenini çağırıyoruz.
                        return <Product key={product.id} product={product} />
                    }
                    // Eşleşmeyenler için null döner ve ekranda bir şey gözükmez.
                    return null;
                })
            }
        </div>
    )
}

export default Productdetails