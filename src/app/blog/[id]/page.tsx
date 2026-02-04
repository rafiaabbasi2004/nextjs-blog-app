import Comments from '@/components/comments';
import FormComment from '@/components/form-comments';
import prisma from '@/lib/db';
import { FC } from 'react';

interface BlogDetailPageProps {
  params: {
    id: string;
  };
}
const BlogDetailPage: FC<BlogDetailPageProps> = async ({ params }) => {
  const post = await prisma.post.findFirst({
    where: {
      id: params.id,
    },
    include: {
      author: true,
    },
  });

  return (
    <div className='max-w-5xl mx-auto py-12 px-6'>
      <article className='bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 mb-8'>
        <h1 className='text-5xl font-bold mb-4 text-white'>{post?.title}</h1>
        <p className='text-white/70 mb-6 pb-4 border-b border-white/20'>Written by {post?.author?.name || 'Anonymous'}</p>
        <div className='text-white/90 text-lg leading-relaxed whitespace-pre-wrap'>{post?.content}</div>
      </article>

      <Comments postId={params.id} />
      <FormComment postId={params.id} />
    </div>
  );
};

export default BlogDetailPage;