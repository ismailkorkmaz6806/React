import React, { useEffect } from 'react'
// useDispatch: Redux action'larını tetiklemek için, useSelector: Store'dan veri çekmek için kullanılır.
import { useDispatch, useSelector } from 'react-redux'
// userSlice içinde tanımladığımız kullanıcıları getirme fonksiyonunu içeri aktarıyoruz.
import { getAllusers } from './redux/userSlice';

function Userlist() {
    // Action'ları dispatch (sevk) edebilmek için hook'u tanımlıyoruz.
    const dispatch = useDispatch();

    // useSelector ile Redux store'undaki 'user' state'ine abone oluyoruz ve içindeki 'users' listesini alıyoruz.
    const { users } = useSelector((state) => state.user);

    // Alınan kullanıcı verisini kontrol amaçlı konsola yazdırıyoruz.
    console.log(users)

    // Bileşen ilk yüklendiğinde (mount) bir kez çalışacak olan yan etki fonksiyonu.
    useEffect(() => {
        // getAllusers bir action creator olduğu için fonksiyon olarak çağrılmalıdır: getAllusers()
        dispatch(getAllusers());
    }, [dispatch]) // dispatch bağımlılık olarak eklenmesi best practice (en iyi uygulama) kabul edilir.

    return (
        <div>
            {/* Arayüzde liste başlığını gösteriyoruz */}
            Userlist
            {/* Buraya users.map(...) ile kullanıcıları ekrana basan kodlar eklenebilir */}
        </div>
    )
}

export default Userlist