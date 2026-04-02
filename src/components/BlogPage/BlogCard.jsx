import React from 'react'
import iconArrow from '../../assets/images/icon-arrow-right.svg';
const BlogCard = ({mainImg,date,title,desc,width}) => {
  return (
   <div className="blog-card-container">
    <div className="blog-card d-flex flex-column " style={{ width: width || "430px", height: "100%" }}  >
        <img src={mainImg} alt="" />
        <div className="content-blog-card d-flex flex-column h-100 p-2">
            <p className="date">{date}</p>
            <p className="blog-title" style={{fontSize:'22px',fontWeight:'500', color:'#223554', flex:'1', display:'flex'}}>
                {title}
            </p>
           <p className="blog-desc">
            {desc}
           </p>
           <div className="btn d-flex justify-content-end" >
                <button type='button' className="btn-read " 
                >Read More <span><img src={iconArrow} alt="" /></span></button>
           </div>
        </div>
    </div>
   </div>
  )
}

export default BlogCard
