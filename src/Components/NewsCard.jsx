import React from "react";
import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, rating, total_view, author, thumbnail_url, details, tags } =
    news;

  // Format date
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-GB",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <div className="card bg-base-100 border border-gray-200 shadow-md hover:shadow-lg transition-all">
      {/* Author Section */}
      <div className="flex justify-between items-center p-4 ">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full "
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author.name}</h3>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="text-gray-500 cursor-pointer  hover:text-blue-500">
            <FaRegBookmark size={24}></FaRegBookmark>
          </button>
          <button className="text-gray-500 cursor-pointer  hover:text-blue-500">
            <FaShareAlt size={24} />
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 pt-3">
        <h2 className="font-bold text-lg text-gray-900">{title}</h2>
      </div>

      {/* Image */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt="Image Upcoming"
          className="rounded-lg w-full h-[262px] object-cover"
        />
      </figure>

      {/* Details */}
      <div className="p-4 text-gray-700 text-sm">
        <p>
          {details.slice(0, 180)}...
          <span className="text-blue-600 cursor-pointer font-medium">
            Read More
          </span>
        </p>

        {/* Tags */}
        <p className="mt-3 text-xs text-gray-500">
          <span className="font-semibold">Tags:</span> {tags.join(", ")}
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center  p-4 text-gray-600">
        {/* Rating */}
        <div className="flex items-center gap-1 text-orange-400">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={
                i < rating.number ? "text-orange-400" : "text-gray-300"
              }
            />
          ))}
          <span className="text-gray-700 ml-1 font-medium">
            {rating.number}
          </span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1 text-gray-500">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
