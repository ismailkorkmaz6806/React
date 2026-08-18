import React from 'react'
import { useFormik } from 'formik';
import { registerFormShemas } from '../shemas/RegisterFormSchemas';

function RegisterForm() {

    const submit = (values, action) => {
        setTimeout(() => {
            action.resetForm();
        }, 2000)
    }

    const { values, errors, handleChange, handleSubmit } = useFormik({
        initialValues: {
            email: '',
            age: '',
            password: '',
            confirmpassword: '',
            term: ''
        },
        validationSchema: registerFormShemas,
        onSubmit: submit
    });

    console.log(formik)
    return (
        <div>
            <form onSubmit={handleSubmit} >
                <div>
                    <label >Email</label>
                    <input type="text" id='email'
                        placeholder='Email giriniz'
                        value={values.email}
                        onChange={handleChange} />
                    {errors.email && <p>{errors.email}</p>}
                </div>

                <div>
                    <label >Yaş</label>
                    <input type="number" id='age'
                        placeholder='yaş giriniz'
                        value={values.age}
                        onChange={handleChange} />
                </div>

                <div>
                    <label >Şifre</label>
                    <input type="password" id='password'
                        placeholder='şifrenizi giriniz'
                        value={values.password}
                        onChange={handleChange} />
                </div>

                <div>
                    <label >Şifre Tekrarı</label>
                    <input type="password" id='confirmPassword'
                        placeholder='Şifrenizi tekrar giriniz'
                        value={values.confirmpassword}
                        onChange={handleChange} />

                </div>

                <div>
                    <label >Kullanıcı sözleşmesini kabul ediyorum</label>
                    <input type="checkbox" id='term'
                        value={values.term}
                        onChange={handleChange} />
                </div>

                <button type='submit' className='saveButton'>Kaydet</button>
            </form>
        </div>
    )
}

export default RegisterForm