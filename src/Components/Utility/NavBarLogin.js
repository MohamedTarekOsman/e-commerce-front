/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { FormControl, Nav, NavDropdown, Navbar } from 'react-bootstrap'
import logo from "../../images/logo.png"
import login from "../../images/login.png"
import cart from "../../images/cart.png"
import { Link, useNavigate } from 'react-router-dom'
import NavbarSearchHook from '../../Hook/Search/navbar-search-hook'
import GetAllUserCartHook from '../../Hook/cart/get-all-user-cart-hook'
import { useTheme } from '../../theme/ThemeProvider'
import { useI18n } from '../../i18n/I18nProvider'

const MoonIcon = () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
)

const SunIcon = () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
)

export default function NavBarLogin() {
    const [searchWord,onChangeSearch]=NavbarSearchHook()
    let word="";
    if(localStorage.getItem('keyword')!=null){
        word=localStorage.getItem('keyword')
    }
    const navigate=useNavigate()
    const { isDark, toggleTheme } = useTheme()
    const { isRtl, toggleLang } = useI18n()
    const  [user,setUser]=useState("")
    useEffect(()=>{
        if(localStorage.getItem('user')!==null) {
            setUser(JSON.parse(localStorage.getItem('user')))
        }    
    },[])
    const logOut=() => {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        setUser('')
        navigate('/login')
    }
    const [itemsNum] = GetAllUserCartHook()
  return (
    <Navbar className="app-navbar sticky-top" expand="lg">
            <div className="app-navbar-inner">
                <Link to='/' className="app-brand" data-no-translate>
                        <img src={logo} alt='logo' className='logo' />
                </Link>

                <div className="nav-controls d-flex align-items-center">
                    <button type="button" className="nav-icon-btn" onClick={toggleLang}
                        aria-label="Change language" title="Change language" data-no-translate>
                        {isRtl ? 'EN' : 'ع'}
                    </button>
                    <button type="button" className="nav-icon-btn" onClick={toggleTheme}
                        aria-label="Change theme" title="Change theme">
                        {isDark ? <SunIcon/> : <MoonIcon/>}
                    </button>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" className="nav-toggle" />
                </div>

                <Navbar.Collapse id="basic-navbar-nav">
                    <FormControl
                        value={word}
                        onChange={onChangeSearch}
                        type="search"
                        placeholder="ابحث..."
                        className="nav-search me-2"
                        aria-label="Search"
                    />
                    <Nav className="nav-actions ms-auto align-items-lg-center">
                        {
                            user !==''?( 
                            <NavDropdown title={user.name} id="basic-nav-dropdown" className="nav-user-dropdown">
                            {user.role==='admin' ? (
                                <NavDropdown.Item><Link to='/admin/allproducts' className='dropdown-item'>لوحة التحكم</Link></NavDropdown.Item>
                            ):(
                                <NavDropdown.Item><Link to='/user/profile' className='dropdown-item'>الصفحة الشخصيه</Link></NavDropdown.Item>
                            )}
                            <NavDropdown.Divider />
                            <NavDropdown.Item  onClick={logOut}>تسجيل الخروج</NavDropdown.Item>
                        </NavDropdown>):(<Link to='/login' className="nav-action">
                            <img src={login} className="login-img" alt="" />
                            <span>دخول</span>
                        </Link>)
                        }
                        <Link to='/cart' className="nav-action nav-cart">
                            <img src={cart} className="login-img" alt="" />
                            <span>العربه</span>
                            {/* keyed on the count so the badge replays its pop when it changes */}
                            <span key={itemsNum || 0} className="nav-cart-badge">{itemsNum || 0}</span>
                        </Link>
                    </Nav>
                </Navbar.Collapse>
            </div>
        </Navbar>
  )
}
