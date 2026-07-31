import React, { useState } from 'react'
import "./AddUser.css";
import axios from 'axios';
import toast from 'react-hot-toast';

import { Link, useNavigate } from 'react-router-dom';

const AddUser = () => {
    const navigate = useNavigate();

    const users = {
        name: "",
        email: "",
        address: "",
    };

    const [user, setUser] = useState(users);

    const inputHandler = (e) => {
        const { name, value } = e.target

        setUser({ ...user, [name]: value }); //split operator
        console.log(name, value);
    }

    const submitForm = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:8000/api/user", user)
            .then((response) => {
                toast.success(response.data.message, { position: "center" })
                navigate("/");
            })

            .catch((error) => {
                console.log(error);
            })
    }



    return (
        <div className='addUser'>
            <Link to={"/"} type="button" className="btn btn-secondary"> <i className="fa-solid fa-backward"></i> Back</Link>
            <h3>Add new user</h3>
            <form className='addUserForm' onSubmit={submitForm}>
                <div className="inputGroup">
                    <label htmlFor="name">Name</label>
                    <input type="text"
                        id="name"
                        name="name"
                        onChange={inputHandler}
                        autoComplete="off"
                        placeholder='Enter your name' />
                </div>
                <div className="inputGroup">
                    <label htmlFor="email">Email</label>
                    <input type="text"
                        id="email"
                        onChange={inputHandler}
                        name="email"
                        autoComplete="off"
                        placeholder='Place your Email' />
                </div>
                <div className="inputGroup">
                    <label htmlFor="address">Address</label>
                    <input type="text"
                        id="address"
                        onChange={inputHandler}
                        name="address" autoComplete="off"
                        placeholder='Enter your address' />
                </div>
                <div className='inputGroup'>
                    <button
                        type="submit"
                        className="btn btn-primary">
                        Submit</button>



                </div>

            </form>

        </div>
    )
}

export default AddUser