"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { posts } from "@/data/content";

const categories = ["All", "Construction", "Interior", "Electrical", "Buying"];

export default function BlogFilter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return posts.filter((post) => {
      const categoryMatch = category === "All" || post.category === category;
      const searchMatch = !normalized || `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <>
      <div className="blog-tools">
        <div className="search-box">
          <span>⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search articles" />
        </div>
        <div className="category-pills">
          {categories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} type="button" onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="blog-grid">
        {filtered.map((post) => (
          <article className="blog-card" key={post.title}>
            <Image src={post.image} alt={post.title} width={800} height={520} />
            <div>
              <span>{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 ? <p className="empty-state">No blog posts match your search.</p> : null}
    </>
  );
}
