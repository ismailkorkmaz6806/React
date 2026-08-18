import * as yup from 'yup';

export const registerFormShemas = yup.object().shape({
    email: yup.string().email("Geçerli email adresi gir").required("email adresi zorunlu"),
    age: yup.number().positive("pozitif bir değer giriniz").integer("tam satı giriniz").required("Yaş alanı zorunlu"),
    password: yup.string().required("şifre zorunlu"),
    confirmpassword: yup.string().required("Zorunlu").oneOf([yup.ref('password', yup.password)])
    term: yup.boolean().required("Lütfen kutucuğu onaylayınız")
}) 