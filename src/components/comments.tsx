import prisma from '@/lib/db';
import { FC } from 'react';
import { Comment } from '@/types/blog';

interface CommentsProps {
  postId: string;
}

const Comments: FC<CommentsProps> = async ({ postId }) => {
  const comments = await prisma.comment.findMany({
    where: {
      postId,
    },
    include: {
      author: true,
    },
  });

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className='mt-8 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl'>
      <h2 className='text-3xl font-bold mb-6 text-white'>Comments ({comments.length})</h2>
      <ul className='space-y-4'>
        {comments.map((comment: Comment) => (
          <li key={comment.id} className='bg-white/5 p-4 rounded-xl border border-white/10'>
            <div className='flex items-center justify-between mb-2'>
              <span className='text-white font-semibold'>{comment.author?.name || 'Anonymous'}</span>
              <span className='text-white/50 text-sm'>{formatDate(comment.createdAt)}</span>
            </div>
            <p className='text-white/80'>{comment.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Comments;