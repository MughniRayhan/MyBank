import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Layout/Root.jsx';
import Home from './Pages/Home/Home.jsx';
import MyBills from './Pages/BillsPage/MyBills.jsx';
import MyProfile from './Pages/Profile/MyProfile.jsx';
import ErrorPage from './Pages/ErrorPage/ErrorPage.jsx';
import Login from './Pages/Login/Login.jsx';
import Register from './Pages/Register/Register.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';
import UpdateProfile from './Components/UpdatedProfile/UpdateProfile.jsx';
import Loader from './Components/Loader/Loader.jsx';
import BillDetails from './Components/BillDetails/BillDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {index:true, path: '/', Component: Home},
      {path: '/bill', element:<Suspense fallback={<Loader/>}><MyBills/></Suspense>},
      {path: '/profile', Component: MyProfile},
      {path: '/*', Component: ErrorPage},
      {path: '/login', Component: Login},
      {path: '/register', Component: Register},
      {path: '/update-profile', Component: UpdateProfile},
      {path: '/bill/:id', Component: BillDetails, loader: ()=> fetch("/billsdata.json"),}
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider>
  <RouterProvider router={router} />
  </AuthProvider>
  </StrictMode>,
)
