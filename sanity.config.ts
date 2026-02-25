
import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import { schema } from './lib/sanity/schema';

export default defineConfig({
  basePath: '/studio', 
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  title: 'Website Content Manager',
  schema,
  plugins: [deskTool()],
});