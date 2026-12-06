import BlogList from './BlogList';
import type { BlogItemProps } from './BlogItem';

interface BlogPageProps {
  posts: BlogItemProps[];
}

/** Blog index page body. The route loads the posts; this only renders them. */
const BlogPage = ({ posts }: BlogPageProps) => (
  <div className="content">
    <h1>Blog</h1>
    <BlogList posts={posts} />
  </div>
);

export default BlogPage;
