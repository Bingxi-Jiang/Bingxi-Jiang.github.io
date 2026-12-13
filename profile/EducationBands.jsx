import { ScrollReveal } from './MotionText';

export default function EducationBands() {
  return (
    <section className="education-bands" id="education-and-perspective" aria-labelledby="education-title">
      <div className="education-band-intro" id="about">
        <div className="section-frame education-band-frame">
          <p className="eyebrow">Education and perspective</p>
          <ScrollReveal as="h2" id="education-title">Open to internships and new graduate roles.</ScrollReveal>
          <p className="education-band-lead">My graduation date is flexible between June and December 2027.</p>
        </div>
      </div>

      <div className="section-frame education-band-frame education-band-details">
        <div className="education-band-content">
          <h3>University of California, Irvine</h3>
          <p className="education-band-degree">B.S. Computer Science + Business Information Management</p>
          <dl className="education-band-facts">
            <div>
              <dt>GPA</dt>
              <dd>3.835 / 4.0</dd>
            </div>
            <div>
              <dt>Coursework</dt>
              <dd>Artificial Intelligence, Machine Learning, Information Retrieval, Probability and Statistics, Database Management</dd>
            </div>
          </dl>
          <div className="education-band-bio">
            <p>I’m a software engineer and machine learning researcher. I enjoy bridging complex model capabilities with practical user-facing systems. Outside the build, I spend time on badminton, hiking, frisbee, content creation, and video editing.</p>
            <p>I care about helping other builders move forward, whether that means organizing a technical event, judging a hackathon, sharing research guidance, or debugging the seam between two parts of a system.</p>
          </div>
        </div>
        <img
          className="education-band-portrait"
          src="/media/field-notes/home/la-tech-week-2026.jpg"
          alt="Portrait of Bingxi Jiang at LA Tech Week"
          width={760}
          height={1012}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
