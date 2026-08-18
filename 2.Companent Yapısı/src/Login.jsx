import React from 'react'

export const isimler = [//export bu şekilde kullanılır
    {
        firstname: "İsmail",
        password: 1
    },
    {
        firstname: "Korkmaz",
        password: 2
    }
]
function Login() {//companent bu oluyor
    //Fragment kapsayıcı div yerine kullanılır
    return (
        <>

            <div>kapsayıcı div
                <div>Login2</div>
                <div>Login</div>
            </div>

            <div>
                <p>Kullanıcı adı</p>
                <input type="text" />
            </div>

            <div>
                <p>Şifreniz</p>
                <input type="text" />
            </div>

            <button>Giriş yap</button>


        </>
    )
}

export default Login//başka yerde çalıştırmak için kullanılır
//bir compenenti tamamen aktarmak istiyorsanız export default
//Bir parçasını aktarmak istiyorsanız export kullanılır ve companentin içinde kullanılmaz