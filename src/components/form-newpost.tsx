'use client';

import { FormData } from '@/types/blog';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ChangeEvent, FormEvent, useState } from 'react';
import ReactTextareaAutosize from 'react-textarea-autosize';

const inputClass =
  'w-full py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 transition-all';

const FormNewPost = () => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    content: '',
  });
  const { data } = useSession();
  const router = useRouter();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post('/api/posts', formData);

      if (response.status === 200) {
        router.push(`/blog/${response.data.newPost.id}`);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <form className='max-w-3xl w-full mx-auto p-10 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 items-center' onSubmit={handleSubmit}>
        <h2 className='text-2xl font-bold mb-8 text-center text-white'>Create New Post</h2>
        {!data?.user?.email && (
          <div className='mb-6 p-5 bg-orange-500/20 backdrop-blur-sm border border-orange-500/50 text-white rounded-xl'>
            Please <a href='/signin' className='underline font-bold hover:text-orange-200'>login</a> to create a blog post
          </div>
        )}
      <div className='mb-6'>
        <label className='block text-white/80 font-semibold mb-2'>Title</label>
        <input
          type='text'
          className={inputClass}
          placeholder='Enter an awesome title...'
          name='title'
          value={formData.title}
          onChange={handleChange}
        />
      </div>
      <div className='mb-6'>
        <label className='block text-white/80 font-semibold mb-2'>Content</label>
        <ReactTextareaAutosize
          minRows={8}
          name='content'
          className={inputClass}
          placeholder='Write your amazing content here...'
          value={formData.content}
          onChange={handleChange}
        />
      </div>
      <button
        disabled={!data?.user?.email}
        type='submit'
        className='bg-white/90 hover:bg-white text-gray-800 text-lg font-semibold py-5 px-8 rounded-xl w-full disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all'
      >
        {data?.user?.email ? 'Publish Post' : 'Login Required to Submit'}
      </button>
    </form>
    </div>
  );
};

export default FormNewPost;