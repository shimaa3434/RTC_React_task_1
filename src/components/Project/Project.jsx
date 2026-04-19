import React from 'react'
import "./Project.css"
const Project = () => {
  return (
    <>
        <div className="container-xxl project py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5 "  style={{maxWidth: "600px"}}>
                <h4 className="section-title">أعمالنا</h4>
                <h1 className="display-5 mb-4">نماذج من مشاريع التنفيذ والتشطيبات</h1>
            </div>
            <div className="row g-4 " >
                <div className="col-lg-4">
                    <div className="nav nav-pills d-flex justify-content-between w-100 h-100 me-4">
                        <button className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4 active" data-bs-toggle="pill" data-bs-target="#tab-pane-1" type="button">
                            <h3 className="m-0">٠١. دبش وتجليد</h3>
                        </button>
                        <button className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4" data-bs-toggle="pill" data-bs-target="#tab-pane-2" type="button">
                            <h3 className="m-0">٠٢. خرسانة مطبوعة</h3>
                        </button>
                        <button className="nav-link w-100 d-flex align-items-center text-start p-4 mb-4" data-bs-toggle="pill" data-bs-target="#tab-pane-3" type="button">
                            <h3 className="m-0">٠٣. هليكوبتر</h3>
                        </button>
                        <button className="nav-link w-100 d-flex align-items-center text-start p-4 mb-0" data-bs-toggle="pill" data-bs-target="#tab-pane-4" type="button">
                            <h3 className="m-0">٠٤. إنترلوك وبندورة</h3>
                        </button>
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className="tab-content w-100">
                        <div className="tab-pane fade show active" id="tab-pane-1">
                            <div className="row g-4">
                                <div className="col-md-6" style={{minHeight: "350px"}}>
                                    <div className="position-relative h-100">
                                        <img className="position-absolute img-fluid w-100 h-100" src="https://alhawari.technavi.tech/assets/img/project-1.jpg"
                                            style={{objectFit: "cover"}} alt="مشروع دبش وتجليد للواجهات والاستنادات — شركة الهواري"/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <h1 className="mb-3">تنفيذ دبش وتجليد للواجهات والاستنادات</h1>
                                    <p className="mb-4">أعمال دبش وتجليد تهدف إلى حماية المنحدرات وتحسين المظهر مع استخدام مواد مناسبة للبيئة المحلية وضمان استقرار التربة والمنشأ.</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>خامات مختارة بعناية</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تنفيذ حسب المواصفات</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>مظهر متناسق ومتين</p>
                                    <a href="#" className="btn btn-primary py-3 px-5 mt-3">اطلب استشارة</a>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="tab-pane-2">
                            <div className="row g-4">
                                <div className="col-md-6" style={{minHeight: "350px"}}>
                                    <div className="position-relative h-100">
                                        <img className="position-absolute img-fluid w-100 h-100" src="https://alhawari.technavi.tech/assets/img/project-2.jpg"
                                            style={{objectFit: "cover"}} alt="مداخل وساحات بخرسانة مطبوعة — شركة الهواري"/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <h1 className="mb-3">مداخل وساحات بخرسانة مطبوعة</h1>
                                    <p className="mb-4">تشطيبات خرسانية مطبوعة تناسب الفلل والمداخل العامة، بأشكال وألوان تضفي طابعاً عصرياً مع مقاومة جيدة للاستخدام.</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تصاميم متنوعة</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>قوة وشكل جمالي</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>مناسبة للساحات والمداخل</p>
                                    <a href="#" className="btn btn-primary py-3 px-5 mt-3">اطلب استشارة</a>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="tab-pane-3">
                            <div className="row g-4">
                                <div className="col-md-6" style={{minHeight: "350px"}}>
                                    <div className="position-relative h-100">
                                        <img className="position-absolute img-fluid w-100 h-100" src="https://alhawari.technavi.tech/assets/img/project-3.jpg"
                                            style={{objectFit: "cover"}} alt="أرضيات هليكوبتر للمصانع والجراجات — شركة الهواري"/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <h1 className="mb-3">أرضيات هليكوبتر للمصانع والجراجات</h1>
                                    <p className="mb-4">تشطيب هليكوبتر يمنح سطحاً أملساً ومستوياً يزيد من قوة التحمل ويسهل التنظيف، مثالي للمساحات الصناعية والتخزين.</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>سطح ناعم ومستوي</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تشطيب احترافي</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>مناسب للأحمال العالية</p>
                                    <a href="#" className="btn btn-primary py-3 px-5 mt-3">اطلب استشارة</a>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="tab-pane-4">
                            <div className="row g-4">
                                <div className="col-md-6" style={{minHeight: "350px"}}>
                                    <div className="position-relative h-100">
                                        <img className="position-absolute img-fluid w-100 h-100" src="https://alhawari.technavi.tech/assets/img/project-4.jpg"
                                            style={{objectFit: "cover",}} alt="مساحات خارجية بإنترلوك وبندورة — شركة الهواري"/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <h1 className="mb-3">مساحات خارجية بإنترلوك وبندورة</h1>
                                    <p className="mb-4">تنسيق الممرات والساحات ببلاط الإنترلوك والبندورة بأشكال عصرية، مع مراعاة الصرف والاستدامة وسهولة الصيانة لاحقاً.</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تصاميم حديثة</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تحمّل للظروف المختلفة</p>
                                    <p><i className="fa fa-check text-primary me-3"></i>تنظيم وجمال للخارجي</p>
                                    <a href="#" className="btn btn-primary py-3 px-5 mt-3">اطلب استشارة</a>
                                </div>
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

export default Project