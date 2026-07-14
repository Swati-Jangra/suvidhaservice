import Image from "next/image";
import { serviceItems } from "@/data/content";

export default function ServiceGrid() {
  return (
    <div className="service-grid">
      {serviceItems.map((service) => (
        <article className="service-card" key={service.title}>
          <Image src={service.image} alt={service.title} width={900} height={560} />
          <div>
            <span className="card-icon">{service.icon}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="tick-list">
              {service.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
