import { ArrowUpRight, CarFront, Bike, ClipboardCheck } from 'lucide-react';
const courses = [
  { title: 'Car Driving', tag: 'FOUR WHEELS. NEW FREEDOM.', text: 'Learn car controls, gear changes, parking and everyday road skills.', fee: '₹11,000', feeLabel: 'Training fee', category: 'LMV', categoryLabel: 'Licence category', image: '/images/courses/fee-lmv.jpg', alt: 'Silver learner car with L signs for car driving training', icon: CarFront, popular: true },
  { title: 'Geared Motorcycle', tag: 'MASTER EVERY GEAR', text: 'Build balance, clutch control and confidence on a geared motorcycle.', fee: '₹8,000', feeLabel: 'Training fee', category: 'MCWG', categoryLabel: 'Licence category', image: '/images/courses/fee-mcwg.jpg', alt: 'Red geared motorcycle for motorcycle riding lessons', icon: Bike },
  { title: 'Scooter Training', tag: 'START SMOOTH. RIDE SAFE.', text: 'Practise smooth starts, safe braking, turns and road awareness.', fee: '₹6,000', feeLabel: 'Training fee', category: 'MCWOG', categoryLabel: 'Licence category', image: '/images/courses/fee-mcwog.jpg', alt: 'White automatic scooter for scooter riding lessons', icon: Bike },
  { title: 'LL Fee & Registration', tag: 'YOUR FIRST STEP', text: 'Begin your learner’s licence and registration process. Ask our team about documents and next steps.', fee: '₹2,000', feeLabel: 'Fee & registration', category: 'LL', categoryLabel: 'Learner’s', image: '/images/courses/driving-test-prep.jpg', alt: 'Instructor explaining driving preparation with a clipboard beside a training car', icon: ClipboardCheck }
];
export default function Courses({ onBook }) {
  return <section id="courses" className="section page-width">
    <div className="section-heading"><div><div className="eyebrow">FIND YOUR STARTING POINT</div><h2>A course for every<br className="sm:hidden"/> kind of driver.</h2></div><p>Choose your vehicle. Build your confidence.<br/>Explore our driving lessons and training fees.</p></div>
    <div className="course-grid">{courses.map(({ title, tag, text, fee, feeLabel, category, categoryLabel, image, alt, icon: Icon, popular }) => <article className="course-card priced-course" key={title}>
      <div className="course-image"><img src={image} alt={alt} loading="lazy"/>{popular && <span className="popular">MOST POPULAR</span>}<span className="course-icon"><Icon size={23}/></span></div>
      <div className="course-body"><span className="mini-label">{tag}</span><h3>{title}</h3><p>{text}</p>
        <dl className="course-pricing"><div><dd className="course-fee">{fee}</dd><dt>{feeLabel}</dt></div><div><dd className="licence-category">{category}</dd><dt>{categoryLabel}</dt></div></dl>
        <button onClick={() => onBook(title)} className="course-link">Explore this course <ArrowUpRight size={18}/></button>
      </div>
    </article>)}</div>
  </section>;
}
