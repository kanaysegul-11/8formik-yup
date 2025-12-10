import React from 'react'
import { useFormik } from 'formik'
import { registerFormSchemas } from '../schemas/RegisterFormSchemas';


function RegisterForm() {
    const submit = (values, action) => {
        setTimeout(() => {
            action.resetForm();
        }, 1000)
    }

    const { values, errors, handleChange, handleSubmit } = useFormik({
        initialValues: {
            email: '',
            age: '',
            password: '',
            confirmPassword: '',
            term: ''
        },
        validationSchema: registerFormSchemas,
        onSubmit: submit
    });

    return (
        <div className='App'>
            <form onSubmit={handleSubmit}>
                <div className='divinput'>
                    <label>Email</label>
                    <input type="text" id='email' placeholder='Email Giriniz?' value={values.email}
                        onChange={handleChange} />
                    {errors.email && <p className='input-error '>{errors.email}</p>}
                </div>

                <div className='divinput'>
                    <label>Yaş</label>
                    <input type="number" id='age' placeholder='Yaşınızı Giriniz?' value={values.age} onChange={handleChange} />
                    {errors.age && <p className='input-error '>{errors.age}</p>}
                </div>

                <div className='divinput'>
                    <label>Şİfre</label>
                    <input type="password" id='password' placeholder='Şifrenizi Giriniz?' value={values.password}
                        onChange={handleChange} />
                    {errors.password && <p className='input-error '>{errors.password}</p>}
                </div>

                <div className='divinput'>
                    <label>Şifre Tekrar</label>
                    <input type="password" id='confirmPassword' placeholder='Şifrenizi Tekrar Giriniz?' value={values.confirmPassword}
                        onChange={handleChange} />
                    {errors.confirmPassword && <p className='input-error '>{errors.confirmPassword}</p>}
                </div>

                <div className='divinput'>
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "flex-start",
                        justifyContent: "flex-start"
                    }}>
                        <input style={{ width: "20px", height: "12px" }} type="checkbox" id='term' value={values.term}
                            onChange={handleChange} /><label>Kullanıcı sözleşmesini kabul ediyorum.</label>
                    </div>
                    {errors.term && <p className='input-error '>{errors.term}</p>}
                </div>
                <button style={{
                    width: "100%",
                    padding: "7px",
                    backgroundColor: "gold",
                    fontWeight: "bold",
                    border: "none",
                    borderRadius: "3px"
                }} type='submit'>Kaydet</button>
            </form>
        </div>
    )
}

export default RegisterForm