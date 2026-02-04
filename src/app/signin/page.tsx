'use client';

import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useState } from 'react';

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Failed to sign in. Please try again.');
        setLoading(false);
      } else if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center py-12 px-4'>
      <div className='max-w-md w-full bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-10'>
        <h2 className='text-4xl font-bold text-center mb-10 text-white'>Login</h2>
        
        {error && (
          <div className='mb-6 p-4 bg-red-500/20 backdrop-blur-sm border border-red-500/50 text-white rounded-xl'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label htmlFor='email' className='block text-white/80 text-sm font-medium mb-2'>
              Username
            </label>
            <input
              id='email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full py-3 px-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 transition-all'
              placeholder='Enter username'
              required
            />
          </div>

          <div>
            <label htmlFor='password' className='block text-white/80 text-sm font-medium mb-2'>
              Password
            </label>
            <input
              id='password'
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full py-3 px-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50 transition-all'
              placeholder='Enter password'
              required
            />
          </div>

          <div className='flex items-center justify-between text-sm'>
            <label className='flex items-center text-white/80'>
              <input type='checkbox' className='mr-2 rounded' />
              Remember Me
            </label>
            <a href='#' className='text-white/80 hover:text-white transition-colors'>
              Forgot Password?
            </a>
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-white/90 hover:bg-white text-gray-800 font-semibold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Signing in...' : 'Submit'}
          </button>
        </form>

        <p className='mt-6 text-center text-white/70 text-sm'>
          Don't have an account? <a href='#' className='text-white font-semibold hover:underline'>Register</a>
        </p>
      </div>
    </div>
  );
}
