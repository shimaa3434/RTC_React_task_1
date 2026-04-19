import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <>
    <div className="container-fluid p-0 pb-5 ">
        <div className="header-carousel position-relative">
            <div className="items position-relative">
                <img className="hero-bg" alt='header-img' src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
                <div className="item">
                    <div className="container">
                        <div className="row justify-content-start">
                            <div className="col-12 col-sm-11 col-lg-8">
                                <h1 className="display-1 text-white ">الهواري — دبش وتجليد بأعلى المعايير</h1>
                                <p className="fs-5 fw-medium text-white mb-4 pb-3">ننفذ أعمال الدبش والتجليد بجودة تضمن المتانة والمظهر الجمالي، مع اعتماد أفضل الخامات وأحدث أساليب التنفيذ لنتائج تدوم لسنوات.</p>
                                <a href="#" className="btn btn-primary py-3 px-5 ">تواصل معنا</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    </>
  )
}

export default Header