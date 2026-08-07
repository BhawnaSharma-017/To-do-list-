import React, { useState } from 'react'

const FormValidation = () => {
    const [formData , setFormData ] = useState({
        "name" :"",
        "email" : "",
        "password" : ""
    })

    const handleChange = (e) =>{
        setFormData(
            {...formData,[e.target.name]:e.target.value}
        )
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        setFormData({
        "name" :"",
        "email" : "",
        "password" : ""
    })
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        Name : <input type="text" name='name' value={formData.name} onChange={handleChange} required/><br /><br />
        Eamil : <input type="email" name='email' value={formData.email} onChange={handleChange} required/><br /><br />
        Password : <input type="password" name='password' value={formData.password} onChange={handleChange} required/>
        <p>Data is submitted of {formData.name} using email {formData.email}</p>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default FormValidation
