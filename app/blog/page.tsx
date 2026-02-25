import Link from 'next/link';
import { client } from '../../lib/sanity/client'; 


const query = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  title,
"slug": slug.current,

}`;

export default async function BlogListingPage() {
  const posts = await client.fetch(query);

  if (!posts || posts.length === 0) {
    return (
      <div className="empty-state">
        <h1>Our Blog</h1>
        <p>No posts have been published yet. Check back soon!</p>
      </div>
    );
  }
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <div className="post-grid" style={{ display: 'grid', gap: '2rem', marginTop: '2rem' }}>
        {posts.map((post: any) => (
          <article 
            key={post._id} 
            style={{ padding: '1.5rem', border: '1px solid #eaeaea', borderRadius: '8px' }}
          >
            <h2>{post.title}</h2>
            <Link 
              href={`/blog/${post.slug}`} 
              style={{ display: 'inline-block', marginTop: '1rem', color: 'blue', textDecoration: 'none' }}
            >
              Read Article →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}