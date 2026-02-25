import { type SchemaTypeDefinition } from 'sanity';

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [
        {
            name: 'product',
            title: 'Product',
            type: 'document',
            fields: [
                { name: 'title', title: 'Product Name', type: 'string' },
                { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
                { name: 'description', title: 'Description', type: 'text' },
                { name: 'image', title: 'Main Image', type: 'image', options: { hotspot: true } }
            ]
        },
        {
            name: 'author',
            title: 'Author',
            type: 'document',
            fields: [
                { name: 'name', title: 'Name', type: 'string' },
                { name: 'image', title: 'Profile Picture', type: 'image', options: { hotspot: true } },
                { name: 'bio', title: 'Bio', type: 'text' }
            ]
        },
        {
            name: 'blogPost',
            title: 'Blog Post',
            type: 'document',
            fields: [
                { name: 'title', title: 'Title', type: 'string' },
                {
                    name: 'slug',
                    title: 'URL Slug',
                    type: 'slug',
                    options: { source: 'title', maxLength: 96 }
                },
                {
                    name: 'author',
                    title: 'Author',
                    type: 'reference',
                    to: [{ type: 'author' }] 
                },
                { name: 'mainImage', title: 'Main Cover Image', type: 'image', options: { hotspot: true } },
                { name: 'publishedAt', title: 'Published at', type: 'datetime' },
                {
                    name: 'body',
                    title: 'Article Body',
                    type: 'array',
                    of: [
                        { type: 'block' },
                        { type: 'image' } 
                    ]
                }
            ]
        },
        {
            name: 'event',
            title: 'Event',
            type: 'document',
            fields: [
                { name: 'title', title: 'Event Title', type: 'string' },
                { name: 'date', title: 'Event Date', type: 'datetime' },
                { name: 'location', title: 'Location', type: 'string' }
            ]
        }
    ],
};