import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DonorNavigation from './DonorNavigation'

const ViewDonor = () => {
     const [data,changeData]=useState([])

    const fetchData =()=>{

        axios.get(" https://host-demo-app.onrender.com/api/donors").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch()

    }
    useEffect(
        ()=>{
            fetchData()
        },[]
    )
  return (
    <div>
        <DonorNavigation/>

    <div className="container mt-4">
        <h2 className="text-center mb-4">View All Donor</h2>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>  Name</th>
              <th> Age</th>
              <th> Gender</th>
              <th> Blood Group</th>
              <th> Phone</th>
              <th> City</th>
              <th>  Weight (kg) </th>
              
             
              
              
              
              
              
            </tr>
          </thead>

          <tbody>
            {
              data.map(
                (value,index)=>{
                  return (
              <tr>
              <td>{value.donor_name}</td>
              <td>{value.age}</td>
              <td>{value.gender}</td>
              <td>{value.blood_group}</td> 
              <td>{value.phone}</td> 
              <td>{value.city}</td> 
              <td>{value.weight_kg}</td> 
              
               
            </tr>

                  )
                }
              )
            }
            
           
          </tbody>
        </table>
      </div>


    </div>
  )
}

export default ViewDonor