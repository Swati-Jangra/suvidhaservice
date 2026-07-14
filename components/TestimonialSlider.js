"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/content";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="testimonial-shell">
      <button className="slider-btn" type="button" aria-label="Previous testimonial" onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}>‹</button>
      <article className="testimonial-card">
        <Image src={item.image} alt={`${item.name} profile`} width={120} height={120} />
        <div className="stars" aria-label="5 star rating">★★★★★</div>
        <p>{item.quote}</p>
        <h3>{item.name}</h3>
        <span>{item.role}</span>
      </article>
      <button className="slider-btn" type="button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % testimonials.length)}>›</button>
    </div>
  );
}
