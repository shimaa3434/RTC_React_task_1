import React from 'react'
import Logo from '../../assets/react.svg'
import './Navbar.css'
const Navbar = () => {
  return (
    <>
    <nav className="navbar site-navbar navbar-expand-lg bg-white navbar-light sticky-top py-lg-0 px-3 px-lg-5 " data-wow-delay="0.1s">
    <a href="#" className="navbar-brand d-flex align-items-center ms-4 ms-lg-0 py-2 py-lg-1">
        <img className="navbar-brand-logo" src={Logo} alt="شركة الهواري" />
    </a>
    <button type="button" className="navbar-toggler navbar-toggler-site me-4 border-0" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="قائمة التنقل">
        <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse site-navbar__collapse" id="navbarCollapse">
        <div className="site-navbar__center w-100">
            <div className="navbar-nav p-4 p-lg-0 align-items-center text-center flex-column flex-lg-row">
                <a href="#" className="nav-item nav-link active">الرئيسية</a>
                <a href="#" className="nav-item nav-link ">من نحن</a>
                <a href="#" className="nav-item nav-link ">الخدمات</a>
                <a href="#" className="nav-item nav-link ">أعمالنا</a>
                <a href="#" className="nav-item nav-link ">اتصل بنا</a>
            </div>
        </div>
        <a href="#" className="btn btn-primary btn-cta-header site-navbar__cta-mobile py-2 px-4 d-flex d-lg-none w-100 mt-2 mb-1 justify-content-center align-items-center rounded-pill">اطلب عرض سعر</a>
        <a href="#" className="btn btn-primary btn-cta-header py-2 px-4 d-none d-lg-inline-flex align-items-center rounded-pill flex-shrink-0 ms-lg-2">اطلب عرض سعر</a>
    </div>
</nav>
    </>
  )
}

export default Navbar