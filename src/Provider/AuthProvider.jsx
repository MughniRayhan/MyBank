import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import app from '../Firebase/firebase.config';
import { getAuth } from "firebase/auth";
import { createUserWithEmailAndPassword } from 'firebase/auth/cordova';
export const AuthContext = createContext()

const auth = getAuth(app);
function AuthProvider({children}) {
    const [user,setUser] = useState(null);

    const createUser = (email,password) =>{
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const authData = {
        user,
        setUser,
        createUser,
    }
 
  return <AuthContext value={authData}>
    {children}
  </AuthContext>
}

export default AuthProvider