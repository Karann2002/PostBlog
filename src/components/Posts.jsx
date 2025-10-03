import React, { useEffect, useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const Posts = () => {
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postperPage = 6;
  const indexLast = currentPage * postperPage;
  const indexFirst = indexLast - postperPage;
  const currentPosts = post.slice(indexFirst, indexLast);
  const totalpages = Math.ceil(post.length / postperPage);

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setTimeout(() => {
          setLoading(false);
        }, 5000);
      });
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-5xl h-full mx-auto">
          {loading ? (
            <div className="flex items-center justify-center w-full h-full">
              loading
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 p-5">
              {currentPosts.map((post) => (
                <div
                  key={post.id}
                  className="relative bg-white rounded-xl p-5 shadow"
                >
                  <button className="absolute top-2 right-2 text-red-500">
                    X
                  </button>
                  <h2 className="font-bold truncate">{post.title}</h2>
                  <h3 className="text-sm ">{post.body.substring(0, 60)}...</h3>
                  <img
                    className="rounded-lg w-full h-40 object-cover my-2"
                    src={`https://picsum.photos/200/300?random=${post.id}`}
                    alt=""
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-center mt-5 space-x-2">
          <button
            onClick={() => setCurrentPage((perv) => Math.max(perv - 1, 1))}
            disabled={currentPage === 1}
            className={` px-4 text-white bg-blue-500 `}
          >
            <FaAngleLeft />
          </button>

          {[...Array(totalpages)].map((_, index) => {
            const pageNum = index + 1;

            if (currentPage <= 2 && pageNum <= 3) {
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-2xl ${
                    currentPage === pageNum ? "bg-gray-500" : "bg-gray-300"
                  }`}
                >
                  {pageNum}
                </button>
              );
            }

            if (currentPage >= totalpages - 1 && pageNum > totalpages - 3) {
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-2xl ${
                    currentPage === pageNum ? "bg-gray-500" : "bg-gray-300"
                  }`}
                >
                  {pageNum}
                </button>
              );
            }
            if (pageNum >= currentPage - 1 && pageNum <= currentPage + 1) {
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-2xl ${
                    currentPage === pageNum ? "bg-gray-500" : "bg-gray-300"
                  }`}
                >
                  {pageNum}
                </button>
              );
            }
          })}

         <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalpages))
            }
            disabled={currentPage === totalpages}
            className={` px-4 text-white bg-blue-500 `}
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Posts;
