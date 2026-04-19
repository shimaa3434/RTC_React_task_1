import React from 'react'
import './Feature.css'
const Feature = () => {
  return (
    <>
    <div class="container-xxl py-5">
        <div class="container">
            <div class="row g-5">
                <div class="col-lg-6" >
                    <h4 class="section-title">لماذا الهواري</h4>
                    <h1 class="display-5 mb-4">الدقة، الجودة، والاحترافية في كل تفصيلة</h1>
                    <p class="mb-4">في الهواري نلتزم بتقديم أفضل النتائج بأعلى المعايير؛ نجمع بين الخبرة الميدانية والالتزام بمواصفات التنفيذ لنمنح عملاءنا ثقة تدوم.</p>
                    <div class="row g-4">
                        <div class="col-12">
                            <div class="d-flex align-items-start">
                                <img class="flex-shrink-0" src="https://alhawari.technavi.tech/assets/img/icons/icon-2.png" alt="" role="presentation"/>
                                <div class="me-4">
                                    <h3>الدقة</h3>
                                    <p class="mb-0">متابعة دقيقة للمستويات والزوايا والتفاصيل لضمان تنفيذ يطابق المخطط والمواصفات المتفق عليها.</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="d-flex align-items-start">
                                <img class="flex-shrink-0" src="https://alhawari.technavi.tech/assets/img/icons/icon-3.png" alt="" role="presentation"/>
                                <div class="me-4">
                                    <h3>الجودة</h3>
                                    <p class="mb-0">اختيار خامات موثوقة وأساليب عمل حديثة لنتائج تتحمل الاستخدام اليومي والظروف المناخية.</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="d-flex align-items-start">
                                <img class="flex-shrink-0" src="https://alhawari.technavi.tech/assets/img/icons/icon-4.png" alt="" role="presentation"/>
                                <div class="me-4">
                                    <h3>الاحترافية</h3>
                                    <p class="mb-0">فريق يعمل بانضباط وتواصل واضح مع العميل من بداية المشروع حتى التسليم.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6 " >
                    <div class="feature-img">
                         <img className="img-fluid" src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="أعمال شركة الهواري"/>
                        <img className="img-fluid" src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=410&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="تنفيذ دبش وتجليد"/>
                    </div>
                </div>
            </div>
        </div>
    </div>

    </>
  )
}

export default Feature