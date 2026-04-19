import React from 'react'
import './Topbar.css'
const Topbar = () => {
  return (
    <>
    <div className="site-topbar container-fluid p-0 wow fadeIn" data-wow-delay="0.1s">
    <div className="container-fluid px-3 px-lg-4 px-xl-5">
        <div className="site-topbar__inner d-none d-lg-flex align-items-center justify-content-between flex-wrap gap-3 py-1 py-lg-1">
            <div className="site-topbar__start d-flex align-items-center flex-wrap gap-2 gap-xl-3">
                <a className="topbar-link topbar-link--phone" href="tel:+201066854759">
                    <span dir="ltr">+20 00000000000</span>
                    <i className="fa fa-phone-alt topbar-link__icon" aria-hidden="true"></i>
                </a>
                <span className="topbar-sep d-none d-xl-inline-flex flex-shrink-0" aria-hidden="true"></span>
                <a className="topbar-link" href="mailto:bwmn900@gmail.com">
                    <span dir="ltr">bwmn900@gmail.com</span>
                    <i className="fa fa-envelope-open topbar-link__icon" aria-hidden="true"></i>
                </a>
            </div>
            <div className="site-topbar__end d-flex align-items-center flex-shrink-0">
                <div className="topbar-social-group d-inline-flex align-items-center gap-1" role="group" aria-label="وسائل التواصل">
                    <span className="btn btn-sm-square topbar-social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-facebook-f" aria-hidden="true"></i></span>
                    <span className="btn btn-sm-square topbar-social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-twitter" aria-hidden="true"></i></span>
                    <span className="btn btn-sm-square topbar-social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-linkedin-in" aria-hidden="true"></i></span>
                    <span className="btn btn-sm-square topbar-social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-instagram" aria-hidden="true"></i></span>
                </div>
            </div>
        </div>
    </div>
</div>
   
    </>
  )
}

export default Topbar