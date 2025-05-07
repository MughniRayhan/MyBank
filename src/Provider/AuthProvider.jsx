import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import app from '../Firebase/firebase.config';
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
export const AuthContext = createContext()

const provider = new GoogleAuthProvider();

const auth = getAuth(app);
function AuthProvider({children}) {
    const [user,setUser] = useState(null);

    const createUser = (email,password) =>{
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signinWithGoogle=()=>{
       return signInWithPopup(auth, provider);
    }

    const authData = {
        user,
        setUser,
        createUser,
        signinWithGoogle,
    }
 
  return <AuthContext value={authData}>
    {children}
  </AuthContext>
}

export default AuthProvider