import React from 'react';
import { ArrowUpRight, Calendar, BookOpen } from 'lucide-react';
import { blogPosts } from '../data/mockData';
import ScrollReveal from './ScrollReveal';

export default function Blog() {
  const handleBlogClick = (title: string) => {
    window.open(`https://wa.me/2348123456789?text=Hello%20Amarlux%20Realty%2C%20I%20read%20your%20blog%20post%20"${encodeURIComponent(title)}"%20and%20would%20like%20more%20details.`, '_blank');
  };

  return (
    <section id="blog" className="bg-[#fafafa] py-20 sm:py-28 overflow-hidden border-b border-navy-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-navy-500 font-sans font-bold text-xs tracking-[0.25em] uppercase block mb-2">
              BLOGS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-900 leading-tight">
              Stay Updated with Our Latest Insights
            </h2>
          </div>
          <button
            id="visit-all-blogs-btn"
            onClick={() => handleBlogClick('Market Insights General')}
            className="self-start sm:self-end px-6 py-3 border border-navy-200 bg-white text-navy-950 hover:bg-navy-900 hover:text-white font-sans font-bold text-xs tracking-wider rounded-full shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Visit All Blogs</span>
            <ArrowUpRight size={14} className="text-navy-500" />
          </button>
        </ScrollReveal>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, idx) => (
            <ScrollReveal key={post.id} delay={idx * 80}>
              <article
                onClick={() => handleBlogClick(post.title)}
                className="bg-white border border-navy-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 transition-all duration-300 flex flex-col h-full group cursor-pointer text-left"
              >
                {/* Media Container */}
                <div className="relative h-48 w-full overflow-hidden bg-navy-50">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Overlaid top-left */}
                  <div className="absolute top-4 left-4 select-none">
                    <span className="bg-navy-900/90 backdrop-blur-md text-navy-400 px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider border border-navy-400/10">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Detail Box */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-3.5">
                  <div className="space-y-2">
                    {/* Date and duration metadata */}
                    <div className="flex items-center gap-4 text-gray-400 text-[10px] font-semibold tracking-wider uppercase select-none">
                      <div className="flex items-center gap-1">
                        <Calendar size={11} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen size={11} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-sm sm:text-base font-extrabold text-navy-950 group-hover:text-navy-500 transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                  </div>

                  {/* Read Article Action Trigger */}
                  <div className="pt-3 border-t border-navy-50 flex items-center justify-between text-[11px] font-sans font-bold text-navy-400 group-hover:text-navy-500 transition-colors">
                    <span>READ INSIGHT</span>
                    <ArrowUpRight size={13} className="text-navy-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

              </article>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
