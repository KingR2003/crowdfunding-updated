import React from "react";
import { Link } from "react-router-dom";

const CategoryCard = ({ category, description, campaignCount = 0, image = null }) => {
  const getCategoryUrl = (cat) => {
    return cat.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <Link to={`/category/${getCategoryUrl(category)}`} className="block group perspective-1000">
      <div className="relative h-full transition-all duration-500 transform-style-3d group-hover:rotate-x-2">
        {/* Card Container */}
        <div className="relative h-full glass-card rounded-3xl overflow-hidden p-1">
          {/* Image Section */}
          <div className="relative h-56 rounded-2xl overflow-hidden">
            {image ? (
              <>
                <img
                  src={image}
                  alt={`${category} category`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-80" />
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-900 to-slate-900" />
            )}

            {/* Floating Badge */}
            <div className="absolute top-4 right-4 translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <span className="bg-blue-500/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg border border-white/20">
                {campaignCount} Active
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
              {category}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2 group-hover:text-gray-300 transition-colors">
              {description}
            </p>

            {/* Action Area */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2 text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                <span>Explore Category</span>
                <svg
                  className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Glow Effects */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        {/* Bottom Reflection/Shadow */}
        <div className="absolute -bottom-4 left-4 right-4 h-4 bg-blue-500/20 blur-xl rounded-[100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </Link>
  );
};

export default CategoryCard;
