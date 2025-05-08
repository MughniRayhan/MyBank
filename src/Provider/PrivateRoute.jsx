import React, { use } from 'react'
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loader from '../Components/Loader/Loader';

function PrivateRoute({children}) {
    const {user,loading,setLoading} = use(AuthContext);
    const location = useLocation()
    if(loading){
        return <Loader/>
    }
if(user && user?.email){
    return children;
}
return <Navigate state={location.pathname}  to='/login'></Navigate>
}

export default PrivateRoute