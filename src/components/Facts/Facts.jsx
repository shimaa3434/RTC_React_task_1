import React from 'react'
import './Facts.css'
const Facts = () => {
  return (
    <>
    <div className="container-xxl py-5">
        <div className="container pt-5">
            <div className="row g-4">
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="fact-item text-center bg-light h-100 p-5 pt-0">
                        <div className="fact-icon">
                            <img src="https://alhawari.technavi.tech/assets/img/icons/icon-2.png" alt="" role="presentation"/>
                        </div>
                        <h3 className="mb-3">خامات مميزة</h3>
                        <p className="mb-0">نعتمد على أفضل الخامات وأحدث أساليب التنفيذ لضمان جودة التشطيب ومقاومة العوامل الجوية مع الوقت.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="fact-item text-center bg-light h-100 p-5 pt-0">
                        <div className="fact-icon">
                            <img src="https://alhawari.technavi.tech/assets/img/icons/icon-3.png" alt="" role="presentation"/>
                        </div>
                        <h3 className="mb-3">متانة ومظهر جمالي</h3>
                        <p className="mb-0">أعمال تدوم لسنوات طويلة مع الحفاظ على مظهر أنيق يلائم الفلل والمداخل والمنشآت التجارية والصناعية.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="fact-item text-center bg-light h-100 p-5 pt-0">
                        <div className="fact-icon">
                            <img src="https://alhawari.technavi.tech/assets/img/icons/icon-4.png" alt="" role="presentation"/>
                        </div>
                        <h3 className="mb-3">دقة في التنفيذ</h3>
                        <p className="mb-0">نلتزم بالدقة والاحترافية في كل تفصيلة لنقدم لعملائنا نتائج تفوق التوقعات بأعلى المعايير.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Facts