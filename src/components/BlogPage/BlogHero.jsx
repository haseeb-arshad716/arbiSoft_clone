import React from 'react';
import blogBannerImg from '../../assets/images/blogBanner.webp';
import circle from '../../assets/images/icon-circle (1).svg';

const BlogHero = () => {
  return (
    <section className="blog-hero position-relative">
       
        <div className="blog-content text-white ">
         <div className="left-blog-content">
           <div className="title">
            Agile as a Leadership Mindset: Integrating Lean UX and Design Thinking for Sustainable Product Success
           </div>
           <div className="desc">
            Agile is a leadership mindset, not just a process. Learn how combining Agile, Lean UX, and Design Thinking helps teams test ideas early, reduce risk, and build products that truly meet user needs....
           </div>
           <div className="row d-flex algin-items-center">
            <div className="col mt-3 ">
                <img src={circle} alt="" /><span className="ms-2 fs-4">Read More</span>
            </div>
           </div>
         </div>
         <div className="right-blog-content">
            <img src={blogBannerImg} alt="" className="img-fluid" />
         </div>
        </div>
    </section>
  )
}

export default BlogHero
