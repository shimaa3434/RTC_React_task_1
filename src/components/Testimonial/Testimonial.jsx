import React from 'react'

import './Testimonial.css'
const Testimonial = () => {
  return (
    <>
        <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5"  style={{maxWidth: "600px"}}>
                <h4 className="section-title">آراء العملاء</h4>
                <h1 className="display-5 mb-4">ثقة عملائنا في جودة التنفيذ والالتزام</h1>
            </div>

            <div className="owl-carousel testimonial-carousel" >
                <div className="testimonial-item text-center" >
                <img className='img-fluid' src='https://alhawari.technavi.tech/assets/img/testimonial-1.jpg' alt='صورة رمزية — عميل منشأة صناعية'/>
                    <p className="fs-5">تشطيب الهليكوبتر للورشة تجاوز توقعاتنا؛ السطح مستوي والتنظيف سهل. تعامل منظم ومواعيد محترمة.</p>
                    <h3>عميل — منشأة صناعية</h3>
                    <span className="text-primary">مالك ورشة</span>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Testimonial