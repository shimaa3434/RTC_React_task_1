import React from 'react'
import './About.css'
const About = () => {
  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-5">
                <div className="col-lg-6 ">
                    <div className="about-img">
                        <img className="img-fluid" src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="أعمال شركة الهواري"/>
                        <img className="img-fluid" src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=410&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="تنفيذ دبش وتجليد"/>
                    </div>
                </div>
                <div className="col-lg-6 " >
                    <h4 className="section-title">من نحن</h4>
                    <h1 className="display-5 mb-4">شركة <span className="text-primary">الهواري</span> — Al-Hawari</h1>
                    <p>نحن متخصصون في تنفيذ أعمال <strong>الدبش والتجليد</strong> بجودة عالية تضمن المتانة والمظهر الجمالي، حيث نعتمد على أفضل الخامات وأحدث أساليب التنفيذ للحصول على نتائج تدوم لسنوات طويلة.</p>
                    <p className="mb-4">كما نقدم خدمات <strong>الخرسانات المطبوعة</strong> التي تجمع بين القوة والشكل العصري، لتناسب المداخل والساحات والفلل، مع تصميمات تحاكي الحجر الطبيعي بأناقة. ونتميز في <strong>تنفيذ أعمال الهليكوبتر</strong> للخرسانة لسطح ناعم ومستوي بدقة عالية، مما يزيد من قوة التحمل ويمنح تشطيباً احترافياً مثالياً للمصانع والجراجات.</p>
                    <p className="mb-4">بالإضافة إلى ذلك، نوفر حلول <strong>الإنترلوك والبندورة</strong> بأحدث التصاميم لإضافة لمسة جمالية وتنظيمية للمساحات الخارجية، مع ضمان تحمّل الظروف المختلفة وسهولة الصيانة.</p>
                    <div className="d-flex align-items-center mb-5">
                        <div className="d-flex flex-shrink-0 align-items-center justify-content-center border border-5 border-primary" style={{width: "120px", height: "120px",}}>
                            <h1 className="display-1 mb-n2">50</h1>
                        </div>
                        <div className="ps-4">
                            <h3>سنوات</h3>
                            <h3>خبرة</h3>
                            <h3 className="mb-0">ميدانية</h3>
                        </div>
                    </div>
                    <a className="btn btn-primary py-3 px-5" href="#">المزيد عنا</a>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default About