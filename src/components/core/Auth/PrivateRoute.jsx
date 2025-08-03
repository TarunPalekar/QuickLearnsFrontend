import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({children}) => {

    const token = localStorage.getItem("token")||null
    console.log(token)

    if(token !== null)
        return children
    else
        return <Navigate to="/login" />

}

export default PrivateRoute
