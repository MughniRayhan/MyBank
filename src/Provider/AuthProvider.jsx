import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import app from '../Firebase/firebase.config';
import { getAuth } from "firebase/auth";
export const AuthContext = createContext()

const auth = getAuth(app);
function AuthProvider({children}) {
    const [user,setUser] = useState(null);

    const authData = {
        user,
        setUser,
    }
 
  return <AuthContext value={authData}>
    {children}
  </AuthContext>
}

export default AuthProvider