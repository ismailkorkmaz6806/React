import React from 'react'
// React Router içinden sayfa yönlendirmesi yapmamızı sağlayan hook'u içe aktarıyoruz.
import { useNavigate } from 'react-router-dom';
// Ürün verilerinin olduğu dosyayı içe aktarıyoruz (Burada kullanmasan da import edilmiş).
import { products } from '../data/products';


// 'Product' adında bir fonksiyonel bileşen tanımlıyoruz. 
// Bu bileşen, üst bileşenden (props aracılığıyla) 'product' nesnesini alıyor.
function Product({ product }) {
    // Destructuring (parçalama) yöntemiyle product nesnesinin içindeki verileri değişkenlere atıyoruz.
    const { id, name, price } = product;

    // Sayfalar arası geçiş yapabilmek için navigate fonksiyonunu oluşturuyoruz.
    const navigate = useNavigate();

    return (
        // Her ürün için gri arka planlı ve alttan boşluklu bir kapsayıcı div oluşturuyoruz.
        <div style={{ marginBottom: '40px', backgroundColor: 'lightgray' }}>
            <div>Ürün Detayı</div>

            {/* Ürünün ismini ve fiyatını ekranda gösteriyoruz */}
            <h3>İsim: {name}</h3>
            <h3>Fiyat: {price}</h3>

            {/* Butona tıklandığında 'navigate' fonksiyonu çalışır. 
                Dinamik bir URL oluşturarak (örneğin: /product-details/5) 
                kullanıcıyı o ürünün detay sayfasına yönlendirir.
            */}
            <button onClick={() => navigate("/product-details/" + id)}>Detayına git</button>
        </div>
    )
}


export default Product;