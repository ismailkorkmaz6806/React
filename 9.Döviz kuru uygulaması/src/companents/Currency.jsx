import React, { useState } from 'react'
import "../css/currency.css"
//mpm ile axiosu terminalde kur burdada import et

let BASE_URL = "htttps://api.freecurrencyapi.com/v1/latest"
let API_KEY = "fca_live_XURFCN0cls9MvrDj8UceJgHjYAJfBsFPtFEFeBXE"


function Currency() {
    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TRY');
    const [result, setresult] = useState(0);

    const exchange = async () => {
        const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`)
      const result=((response.data.data[toCurrency])*amount).toFixed(2);
      console.log(result)

    }

    return (
        <div className='curency-div'>
            <div style={{ fontFamily: "arial", backgroundColor: "black", color: "white", width: "100%", textAlign: "center" }}>
                <h3>DÖVİZ KURU UYGULAMASI</h3>
            </div>

            <div style={{ marginTop: "25px" }}>
                <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    type="number" className='amount' />
                <select onChange={(e) => setFromCurrency(e.target.value)} className='from-currency-option'>
                    <option >USD</option>
                    <option >EURO</option>
                    <option >TRY</option>
                </select>

            //*Buraya bir tane react ikonu ekliyoruz npm react ikons kütüphanesi eklememiz lazım ilk önce

                <select onChange={(e) => setToCurrency(e.target.value)} className='to-currency-option'>
                    <option >TRY</option>
                    <option >USD</option>
                    <option >EURO</option>
                </select>

                <input
                    value={result} onChange={(e) => setresult(e.target.value)}
                    type="number" className='result' />
            </div>

            <div>
                <button
                    onClick={exchange}
                    className='exchange-button'>Çevir</button>
            </div>
        </div>



    )
}

export default Currency