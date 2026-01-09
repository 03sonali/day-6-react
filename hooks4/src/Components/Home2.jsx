import React, { useState } from 'react'

function Home2() {
    const [form, setForm] = useState({
        firstname : '',
        lastname : '',
        email : ''
    });
  return (
    <div>
        <label htmlFor="fname">
            First Name :
            <input type="text" 
            value={form.firstname}
            onChange={e => {
                setForm({
                    ...form,
                    firstname : e.target.value
                })
            }}
            />
        </label>

        <label htmlFor="lname">
            Last Name :
            <input type="text" 
            value={form.lastname}
            onChange={e => {
                setForm({
                    ...form,
                    lastname : e.target.value
                })
            }}
            />
        </label>

        <label htmlFor="email">
            Email :
            <input type="email" 
            value={form.email}
            onChange={e => {
                setForm({
                    ...form,
                    email : e.target.value
                })
            }}
            />
        </label>

        <p>{form.firstname}</p>
        <p>{form.lastname}</p>
        <p>{form.email}</p>
    </div>
  )
}

export default Home2