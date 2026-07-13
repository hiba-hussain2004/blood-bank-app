import React from 'react'
import DonorNavigation from './DonorNavigation'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    
   <div>
    <DonorNavigation/>
    <div className="home-page">
      <div className="home-card">
        <h1>Blood Bank Management System</h1>

        <p>
          Welcome to the Blood Bank Management System.
          This application helps you manage blood donor records easily and efficiently.
        </p>

        <Link to="/add"><button className="home-btn">
          Get Started
        </button></Link>
      </div>
    </div>




   </div>
  )
}

export default HomePage