import React from 'react'
import './Contact.css'
const Contact = () => {
  return (
    <>
    <div className="container-xxl py-5" id="contact">
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-6 " >
                    <h4 className="section-title">تواصل معنا</h4>
                    <h1 className="display-5 mb-4">اطلب استشارة أو عرض سعر لمشروعك</h1>
                    <p className="mb-4">صف لنا نوع العمل (دبش، تجليد، خرسانة مطبوعة، هليكوبتر، إنترلوك…) والمساحة التقريبية، وسنعاودك بخطوات واضحة ومناسبة لميزانيتك.</p>
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="d-flex">
                                <div className="d-flex flex-shrink-0 align-items-center justify-content-center bg-light" style={{width: "65px", height: "65px"}}>
                                    <i className="fa fa-2x fa-phone-alt text-primary"></i>
                                </div>
                                <div className="ms-4">
                                    <p className="mb-2">اتصل بنا</p>
                                    <h3 className="mb-0"><a href="tel:+201066854759" className="text-dark text-decoration-none">+20 10 66854759</a></h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="d-flex">
                                <div className="d-flex flex-shrink-0 align-items-center justify-content-center bg-light" style={{width: "65px", height: "65px"}}>
                                    <i className="fa fa-2x fa-envelope-open text-primary"></i>
                                </div>
                                <div className="ms-4">
                                    <p className="mb-2">راسلنا</p>
                                    <h3 className="mb-0"><a href="mailto:info@example.com" className="text-dark text-decoration-none" dir="ltr">info@example.com</a></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 " >
                    
                    
                    <form action="https://alhawari.technavi.tech/contact" method="post" className="row g-3" novalidate>                   
                        <div className="col-12 col-sm-6">
                            <input type="text" className="form-control " name="name" value="" placeholder="الاسم" style={{height: "55px"}} required />
                        </div>
                        <div className="col-12 col-sm-6">
                            <input type="email" className="form-control " name="email" value="" placeholder="البريد الإلكتروني" style={{height: "55px"}} required/>
                        </div>
                        <div className="col-12">
                            <select className="form-select " name="subject" style={{height: "55px"}} required>
                                <option value="" disabled selected>نوع الطلب أو الخدمة</option>
                                <option value="طلب عرض سعر — دبش وتجليد" >دبش وتجليد</option>
                                <option value="طلب عرض سعر — خرسانة مطبوعة" >خرسانة مطبوعة</option>
                                <option value="طلب عرض سعر — هليكوبتر خرسانة" >هليكوبتر خرسانة</option>
                                <option value="طلب عرض سعر — إنترلوك" >إنترلوك</option>
                                <option value="طلب عرض سعر — بندورة" >بندورة</option>
                                <option value="استفسار عام" >استفسار عام</option>
                                <option value="أخرى" >أخرى</option>
                            </select>
                        </div>
                        <div className="col-12">
                            <textarea className="form-control " name="message" rows="5" placeholder="صف المشروع، الموقع، رقم الجوال، وأي موعد تفضّل للتواصل" required></textarea>
                        </div>
                        <div className="col-12">
                            <button className="btn btn-primary w-100 py-3" type="submit">إرسال الطلب</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Contact