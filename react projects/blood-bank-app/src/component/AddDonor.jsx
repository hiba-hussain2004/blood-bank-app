import axios from 'axios'
import React, { useState } from 'react'
import DonorNavigation from './DonorNavigation'

const AddDonor = () => {
    const [input, changeInput] = useState(
        {
            "donor_name": "",
            "age": "",
            "gender": "",
            "blood_group": "",
            "phone": "",
            "email": "",
            "city": "",
            "weight_kg": "",
            "last_donation_date": ""



        }
    )
    const inputHandler = (event) => {

        changeInput({ ...input, [event.target.name]: event.target.value })
    }
    const readValue = () => {
        console.log(input)
        axios.post("https://host-demo-app.onrender.com/api/add-donor", input).then(
            (response) => {
                console.log(response.data)
                alert("Doner added successfully")
            }
        ).catch(
            (error) => {
                console.log(error.response.data);
                console.log(error.response.status);
            }
        )
    }
    return (
        <div>

       <DonorNavigation/>
        <div className="container mt-5">
            <div className="card shadow p-4 form-box">
                <h3 className="text-center mb-4">ADD DONOR</h3>
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                        <div className="row g-3">
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">


                                <label htmlFor="" className="form-label">   Donor Name</label>
                                <input type="text" className="form-control" name="donor_name" value={input.donor_name} onChange={inputHandler} required />

                            </div>




                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Age</label>
                                <input type="number" className="form-control" name="age" value={input.age} onChange={inputHandler} required />

                            </div>






                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Gender</label>
                                <select
                                    className="form-control"
                                    name="gender"
                                    value={input.gender}
                                    onChange={inputHandler}
                                >
                                    <option value="">--SELECT--</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Blood Group</label>

                                <select
                                    className="form-control"
                                    name="blood_group"
                                    value={input.blood_group}
                                    onChange={inputHandler}
                                >
                                    <option value="">--SELECT--</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>

                                </select>


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Phone </label>
                                <input type="tel" className="form-control" name="phone" value={input.phone} onChange={inputHandler} required maxLength={10} pattern="[0-9]{10}" />


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Email</label>
                                <input type="email" className="form-control" name="email" value={input.email} onChange={inputHandler} />


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> City </label>
                                <input type="text" className="form-control" name="city" value={input.city} onChange={inputHandler} required />


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                <label htmlFor="" className="form-label"> Weight_kg </label>
                                <input type="number" className="form-control" name="weight_kg" value={input.weight_kg} onChange={inputHandler} required   min="50" />
                                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                                    <label htmlFor="" className="form-label"> Last Donation Date </label>
                                    <input type="date" className="form-control" name="last_donation_date" value={input.last_donation_date} onChange={inputHandler} />


                                </div>


                            </div>













                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                                <button className="btn btn-dark" onClick={readValue}>SUBMIT</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

         </div>

    )
}

export default AddDonor