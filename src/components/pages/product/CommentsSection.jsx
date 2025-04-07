'use client';

import React, { useState } from 'react';
import { FiMessageCircle } from 'react-icons/fi';

const comments = [
  {
    id: 1,
    author: 'کاربر علی',
    content: 'این مطلب خیلی مفید بود. ممنون!',
    replies: [
      {
        id: 11,
        author: 'ادمین',
        content: 'ممنون از نظرت علی جان 🌟',
        isAdmin: true
      }
    ]
  },
  {
    id: 2,
    author: 'کاربر سارا',
    content: 'چطور می‌تونم فایل‌ها رو دانلود کنم؟',
    replies: [
      {
        id: 21,
        author: 'کاربر ندا',
        content: 'من تونستم با کلیک روی لینک داخل متن دانلود کنم.'
      },
      {
        id: 22,
        author: 'ادمین',
        content: 'درسته، لینک دانلود در بخش منابع قرار گرفته ✔️',
        isAdmin: true
      }
    ]
  },
  {
    id: 3,
    author: 'کاربر سارا',
    content: 'چطور می‌تونم فایل‌ها رو دانلود کنم؟',
    replies: [
      {
        id: 21,
        author: 'کاربر سوگند',
        content: 'من تونستم با کلیک روی لینک داخل متن دانلود کنم.'
      }
    ]
  }
];

const CommentsSection = () => {
  const [allComents, setAllComments] = useState(false);
  console.log(comments.length);

  let number = 2;
  if (allComents) {
    number = comments.length;
  }

  return (
    <div className=" w-full mx-auto p-4   space-y-6">
      <h2 className=" text-base flex md:items-start px-8 py-4 font-semibold mb-4 text-gray-600">
        نقد و بررسی از سوی کاربران
      </h2>
      {comments?.slice(0, number)?.map((comment) => (
        <div
          key={comment.id}
          className="px-8 py-12 space-y-3 bg-gray-50 rounded-2xl shadow-md "
        >
          <div className="flex items-center gap-2">
            <FiMessageCircle className="text-gray-500 w-4 h-4" />
            <span className="font-semibold">{comment.author}</span>
            {comment.isAdmin && (
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded">
                ادمین
              </span>
            )}
          </div>
          <p className=" flex items-start py-2 px-6 text-gray-800">
            {comment.content}
          </p>

          {comment.replies && comment.replies.length > 0 && (
            <div className="pl-6  space-y-4 mt-4">
              {comment.replies.map((reply) => (
                <div
                  key={reply.id}
                  className="bg-gray-200 px-2 py-4  rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <FiMessageCircle className="text-gray-500 w-4 h-4" />
                    <span className="font-semibold">{reply.author}</span>
                    {reply.isAdmin && (
                      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded">
                        ادمین
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 mt-1 mx-auto">{reply.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      {!allComents && (
        <div
          onClick={() => setAllComments(true)}
          className="w-12/12 flex items-center justify-center cursor-pointer"
        >
          <div className="bg-blue-200 text-blue-950 font-semibold p-4 w-6/12 md:w-3/12 rounded-lg ">
            مشاهده تمامی نظرات{' '}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsSection;
