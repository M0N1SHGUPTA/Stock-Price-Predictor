import {useContext} from 'react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Header = () => {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
  const navigate = useNavigate();

  const handleLogout = () =>{
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    console.log('Logged out');
    navigate('/login')
  }
  return (
    <>
        <nav className='navbar'>
            <div className="container">
            <Link className='navbar-brand' to="/">Stock Prediction Portal</Link>

            <div className="navbar-actions">
              {isLoggedIn ? (
                <>
                <Button text='Dashboard' class="btn--primary" url="/dashboard" />
                &nbsp;
                <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                <Button text='Login' class="btn--ghost" url="/login" />
                &nbsp;
                <Button text='Register' class="btn--primary" url="/register" />
                </>
              )}
                
            </div>
            </div>
        </nav>
    </>
  )
}

export default Header