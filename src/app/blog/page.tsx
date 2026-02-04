import prisma from '@/lib/db';
import { Post } from '@/types/blog';
import Link from 'next/link';

const BlogsPage = async () => {
  const posts = await prisma.post.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      author: true,
    },
  });

  return (
    <div className='max-w-7xl mx-auto py-12 px-6'>
      <h1 className='text-5xl font-bold mb-8 text-center text-white'>All Blog Posts</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {posts.map((post: Post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className='bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20 hover:border-white/40 transition-all hover:scale-105'
          >
            <h2 className='text-2xl font-bold mb-3 text-white'>{post.title}</h2>
            <p className='text-white/70 text-sm'>by {post.author?.name || 'Anonymous'}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;