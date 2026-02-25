import Image from 'next/image';
import { client } from '../../../lib/sanity/client';
import { PortableText } from '@portabletext/react';
import { createImageUrlBuilder } from '@sanity/image-url'
import { formatPublishedDate } from '../../../lib/utils/formatdate';


const builder = createImageUrlBuilder(client);
function urlFor(source: any) {
    return builder.image(source);
}

const query = `*[_type == "blogPost" && slug.current == $slug][0] {
  title,
    "slug": slug.current,
    publishedAt,
    author->,
    "img": mainImage,
    body
}`;

export default async function BlogPostPage(props: { params: { slug: string } }) {
    const params = (await props.params)
    const slug = params.slug
    const post = await client.fetch(query, { slug });

    console.log('Fetched post:', post);

    if (!post) {
        return (
            <div className="error-state">
                <h1>404 - Post Not Found</h1>
                <p>The article you are looking for does not exist.</p>
            </div>
        );
    }

    return (
        <article style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>

            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{post.title}</h1>
                <p style={{ color: '#666' }}>Written by {post.author?.name || 'Unknown Author'}</p>
                <Image
                    src={urlFor(post.author.image).url()}
                    alt={`Cover image for ${post.author?.name || 'Unknown Author'}`}
                    width={400}
                    height={400}
                    style={{ borderRadius: '12px' }}
                    priority
                    className='h-8 w-8'
                />
                <p>{formatPublishedDate(post.publishedAt)}</p>
            </header>

            {post.img && (
                <div style={{ position: 'relative', width: '100%', height: '400px', marginBottom: '2rem' }}>
                    <Image
                        src={urlFor(post.img).url()}
                        alt={`Cover image for ${post.title}`}
                        width={800}
                        height={800}
                        style={{ objectFit: 'cover', borderRadius: '12px' }}
                        priority
                    />

                </div>
            )}

            <div className="prose">
                <PortableText components={{
                    block: {
                        h1: ({ children }) => <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{children}</h1>,
                        h2: ({ children }) => <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{children}</h2>,
                        h3: ({ children }) => <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{children}</h3>,
                    },
                    types: {
                        // Custom objects like images GO HERE, not in 'block'
                        image: ({ value } : { value: any }) => {
                            if (!value?.asset?._ref) return null; // Always fail fast if data is missing

                            return (
                                <div style={{ position: 'relative', width: '100%', height: '400px', margin: '2rem 0' }}>
                                    <Image
                                        src={urlFor(value).auto('format').fit('max').url()}
                                        alt={value.alt || 'Article inline image'}
                                        fill
                                        style={{ objectFit: 'contain', borderRadius: '8px' }}
                                        sizes="(max-width: 800px) 100vw, 800px"
                                    />
                                </div>
                            );
                        }
                    }
                    }}
                    value={post.body}
                />
            </div>

        </article>
    );
}