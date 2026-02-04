'use client';

import axios from 'axios';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { ChangeEvent, FC, useState } from 'react';

interface FormCommentProps {
  postId: string;
}
const FormComment: FC<FormCommentProps> = ({ postId }) => {
  const [comment, setComment] = useState<string>('');
  const router = useRouter();
  const { data } = useSession();

  const handleCommentChange = (e: ChangeEvent<HTMLInputElement>) => {
    setComment(e.target.value);
  };

  const handleSubmitComment = async () => {
    if (comment.trim() !== '') {
      try {
        const newComment = await axios.post('/api/comments', {
          postId,
          text: comment,
        });
        if (newComment.status === 200) {
          router.refresh();
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className='mt-8 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl'>
      <div>
        <label htmlFor='comment' className='block text-white text-lg font-bold mb-3'>Add Your Comment</label>
        <input
          value={comment}
          onChange={handleCommentChange}
          type='text'
          className='w-full py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 transition-all'
          name='comment'
          placeholder='Share your thoughts...'
        />
        <button
          disabled={!data?.user?.email}
          onClick={handleSubmitComment}
          className='bg-white/90 hover:bg-white text-gray-800 font-semibold text-lg py-4 px-6 rounded-xl mt-4 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all'
        >
          Submit Comment
        </button>
      </div>
    </div>
  );
};

export default FormComment;