import React from 'react';

export function App() {
  return (
    <div className="page">
      <header className="top">
        <span className="mark">د. سمير شوقي</span>
        <span className="spec">طب وجراحة العيون</span>
        <a className="tel lat" href="tel:+201556638552">0155 663 8552</a>
      </header>

      <section className="chart" aria-label="بطاقة العيادة">
        <div className="l1">د. سمير شوقي</div>
        <div className="l2">طب وجراحة العيون</div>
        <div className="l3">سموحة، الإسكندرية</div>
        <div className="l4">عيادة الدكتور سمير شوقي لطب العيون</div>
        <div className="l5 lat">0155 663 8552</div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>العيادة</h2>
          <p className="addr">
            أبراج الشاكر، برج ب<br />
            شارع <span className="lat nowrap">288</span>، متفرع من شارع زكي رجب<br />
            سموحة، الإسكندرية
          </p>
          <p className="since">طب وجراحة العيون منذ عام <span className="lat nowrap">2000</span>.</p>
        </div>
      </section>

      <section className="band flip">
        <div className="wrap">
          <h2>التواصل</h2>
          <a className="big" href="tel:+201556638552"><span className="lat">0155 663 8552</span></a>
          <a className="mail" href="mailto:drsamireyeclinic@gmail.com"><span className="lat">drsamireyeclinic@gmail.com</span></a>
          <p className="hint">الحجز والتأكيد على الهاتف.</p>
        </div>
      </section>

      <section className="band last">
        <div className="wrap">
          <h2>ما لا تنشره العيادة</h2>
          <ul className="unp">
            <li><span>مواعيد العمل</span><span className="no">غير منشورة</span></li>
            <li><span>قائمة الخدمات</span><span className="no">غير منشورة</span></li>
            <li><span>الأسعار</span><span className="no">غير منشورة</span></li>
          </ul>
          <p className="hint">هذه الصفحة لا تخترع ما لم تنشره العيادة. المنشور منها هو الاسم والتخصص والعنوان والهاتف والبريد.</p>
        </div>
      </section>

      <footer className="ft">
        <div className="wrap">
          <p>صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات من موقع العيادة <span className="lat nowrap">samirshawki.wixsite.com</span>.</p>
          <p className="cr">demo build 18</p>
        </div>
      </footer>
    </div>
  );
}
