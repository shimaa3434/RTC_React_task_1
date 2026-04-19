import React from 'react'
import './Footer.css'
import Logo from "../../assets/react.svg"
const Footer = () => {
  return (
    <>
    <footer className="footer site-footer container-fluid mt-5 px-0 ">
    <div className="site-footer__main pt-5 pb-4">
        <div className="container py-lg-2">
            <div className="row g-4 g-lg-5">
                <div className="col-lg-3 col-md-6">
                    <a href="https://alhawari.technavi.tech" className="site-footer__logo-link d-inline-block mb-3">
                        <img src={Logo} className="site-footer__logo" alt="شركة الهواري"/>
                    </a>
                    <p className="site-footer__lead small mb-4">أعمال دبش وتجليد وخرسانة مطبوعة ومساحات خارجية بمعايير احترافية في مصر.</p>
                
                    <div className="site-footer__social d-flex flex-wrap gap-2 pt-3" role="group" aria-label="وسائل التواصل">
                        <span className="site-footer__social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-twitter" aria-hidden="true"></i></span>
                        <span className="site-footer__social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-facebook-f" aria-hidden="true"></i></span>
                        <span className="site-footer__social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-youtube" aria-hidden="true"></i></span>
                        <span className="site-footer__social-btn site-social-link--disabled" aria-hidden="true"><i className="fab fa-linkedin-in" aria-hidden="true"></i></span>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h3 className="site-footer__heading text-white">خدماتنا</h3>
                    <nav className="d-flex flex-column gap-1" aria-label="خدماتنا">
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">جميع الخدمات</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">دبش وتجليد</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">خرسانة مطبوعة</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">هليكوبتر خرسانة</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">إنترلوك وبندورة</a>
                    </nav>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h3 className="site-footer__heading text-white">روابط</h3>
                    <nav className="d-flex flex-column gap-1" aria-label="روابط الموقع">
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/about">من نحن</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/contact">اتصل بنا</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/services">الخدمات</a>
                        <a className="site-footer__link" href="https://alhawari.technavi.tech/projects">أعمالنا</a>
                    </nav>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h3 className="site-footer__heading text-white">اطلب عرض سعر</h3>
                    <p className="site-footer__lead small mb-4">صف نوع المشروع والمساحة التقريبية وسنعاودك بخطوات واضحة ومناسبة لميزانيتك.</p>
                    <a href="https://alhawari.technavi.tech/#contact" className="btn btn-primary site-footer__cta rounded-pill px-4 py-2 fw-semibold">نموذج التواصل</a>
                </div>
            </div>
        </div>
    </div>
    <div className="site-footer__bottom copyright">
        <div className="container">
            <div className="row align-items-center py-4">
                <div className="col-md-8 text-center text-md-start mb-3 mb-md-0">
                    <span className="site-footer__muted">&copy; 2026</span>
                    <a href="https://alhawari.technavi.tech" className="site-footer__bottom-link ms-1">شركة الهواري — Al-Hawari</a>
                    <span className="site-footer__muted">، جميع الحقوق محفوظة.</span>
                </div>
         
            </div>
        </div>
    </div>
</footer>
    </>
  )
}

export default Footer