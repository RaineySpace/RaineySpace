import type { Post } from '@/lib/posts';
import TableOfContents from '@/app/[slug]/TableOfContents';
import EntityHeader from '@/app/components/EntityHeader';
import MarkdownContent from '@/app/components/MarkdownContent';

/** Shared document layout; content loading, SEO and redirects stay in the route. */
export default function EntityDetail({ post }: { post: Post }) {
  return (
    <>
      <TableOfContents headings={post.headings} />
      <article className="markdown">
        <EntityHeader post={post} />
        <MarkdownContent
          html={post.content}
          images={post.images}
          location={post.location || undefined}
          date={post.dateText || undefined}
        />
      </article>
    </>
  );
}
