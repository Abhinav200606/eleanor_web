import React from "react";
import "./Blog.css";

import b1 from "../../assets/blog1.webp";
import b2 from "../../assets/blog2.webp";
import b3 from "../../assets/blog3.webp";

function Blog() {
  const blogs = [
    {
      img: b1,
      tag: "DESIGN TIPS",
      title: "How to Use Green in your Space"
    },
    {
      img: b2,
      tag: "ORGANIZATION",
      title: "10 Amazing Hacks for Keeping your Closet Tidy"
    },
    {
      img: b3,
      tag: "DESIGN",
      title: "Should You Add a Double Island to your Kitchen?"
    }
  ];

  return (
    <section className="blogSection text-center">
      <p className="blogTop">read the latest</p>
      <h2 className="blogTitle">THE BLOG</h2>

      <div className="blogRow">
        {blogs.map((b, i) => (
          <div className="blogCard" key={i}>
            <img src={b.img} className="blogImg" alt="" />
            <p className="blogTag">{b.tag}</p>
            <h3 className="blogHeading">{b.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
