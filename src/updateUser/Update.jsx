import React, { useEffect, useState } from 'react'
import "./Update.css";
import axios from 'axios';
import toast from 'react-hot-toast';

import { Link, useNavigate, useParams } from 'react-router-dom';

const Update = () => {
    const navigate = useNavigate();

    const users = {
        name: "",
        email: "",
        address: "",
    };

    const [user, setUser] = useState(users);
    const { id } = useParams();

    const inputHandler = (e) => {
        const { name, value } = e.target

        setUser({ ...user, [name]: value }); //split operator
    };

    useEffect(() => {
        axios.get(`http://localhost:8000/api/user/` + id)
            .then((response) => {
                setUser(response.data)
            })
            .catch((error) => {
                console.log(error);
            })
    }, [id])

    const submitForm = async (e) => {
        e.preventDefault();
        await axios.put(`http://localhost:8000/api/user/${id}`, user)
            .then((response) => {
                toast.success(response.data.message, { position: "center" })
                navigate("/");
            })

            .catch((error) => {
                console.log(error);
            })
    }



    return (
        <div className='updateUser'>
            <Link to={"/"} type="button" className="btn btn-secondary"> <i class="fa-solid fa-backward"></i> Back</Link>
            <h3>Update User Form</h3>
            <form className='updateUserForm' onSubmit={submitForm}>
                <div className="inputGroup">
                    <label htmlFor="name">Name</label>
                    <input type="text"
                        id="name"
                        name="name"
                        value={user.name}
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
                        value={user.email}
                        autoComplete="off"
                        placeholder='Place your Email' />
                </div>
                <div className="inputGroup">
                    <label htmlFor="address">Address</label>
                    <input type="text"
                        id="address"
                        value={user.address}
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

export default Update