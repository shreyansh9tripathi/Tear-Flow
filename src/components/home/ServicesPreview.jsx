
const services = [
  {
    number: "01",
    title: "Web Development",
    description: "Modern and responsive websites for growing businesses.",
    tags: "React · Websites · Frontend",
  },
  {
    number: "02",
    title: "Custom Software",
    description: "Custom software solutions for business requirements.",
    tags: "Software · Dashboard · Systems",
  },
  {
    number: "03",
    title: "Business Automation",
    description: "Automate repetitive tasks and improve business workflows.",
    tags: "Workflow · Automation · APIs",
  },
  {
    number: "04",
    title: "AI Solutions",
    description: "AI-powered features and intelligent business integrations.",
    tags: "AI · Chatbots · Integration",
  },
];

function ServicesPreview() {
  return (
    <section className="services-section">
      <div className="section-heading">
        <p className="section-tag">WHAT WE DO</p>
        <h2>Our <span>Services</span></h2>
        <p>Technology solutions that help businesses grow.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-tags">{service.tags}</span>
            <div className="service-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesPreview;
