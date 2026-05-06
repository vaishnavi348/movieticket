import { Link } from 'lucide-react'
import React from 'react'
import { assets } from '../../assets/assets'

const AdminNavbar = () => {
  return (
    <div>
        <Link to='/'>
        <img src={assets.logo} alt="logo" className='w-36 h-auto' /> 
        </Link>
    </div>
  )
}

export default AdminNavbar