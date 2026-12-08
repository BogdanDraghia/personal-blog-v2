// Small, fixed sample data for stories. Kept separate from content/ so stories stay stable
// when real projects, posts or illustrations are added.
import type { BlogItemProps } from '~/components/modules/Blog/BlogItem';
import type { IllustrationData } from '~/routes/illustrations';
import type { ProjectData, TagData } from '~/routes/project';

export const sampleTags: TagData[] = [
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'React', color: '#61DBFB' },
  { name: 'AWS', color: '#FF9900' },
  { name: 'IoT', color: '#6ACE92' },
  { name: 'CDK', color: '#232F3E' },
  { name: 'Hardware', color: '#E34F26' },
];

export const sampleProjects: ProjectData[] = [
  {
    title: 'Sample IoT project',
    thumbnail: '/images/projects/dutch-house/dutch-house.png',
    content: 'A short description of a hardware project controlled from a web app.',
    tags: ['IoT', 'React', 'TypeScript', 'Hardware'],
    links: [
      { label: 'Github', url: 'https://example.com/repo' },
      { label: 'Demo', url: 'https://example.com/demo' },
    ],
  },
  {
    title: 'Sample cloud project',
    thumbnail: '/images/projects/products-vector/products-vector.png',
    content: 'A proof of concept running on serverless infrastructure.',
    tags: ['AWS', 'CDK', 'TypeScript'],
    links: [{ label: 'Github', url: 'https://example.com/repo' }],
  },
];

export const samplePosts: BlogItemProps[] = [1, 2, 3].map((n) => ({
  title: `Sample post ${n}`,
  date: '2025-01-12',
  slug: `sample-post-${n}`,
  excerpt: 'A one-line summary of what this post covers.',
  thumbnailUrl: n === 1 ? '/images/blog/docker-wsl/docker-wsl-thumbnail.jpg' : undefined,
}));

export const sampleIllustrations: IllustrationData[] = [
  {
    id: 'sample-house',
    title: 'Sample house',
    dominantColor: '#7997F2',
    palette: ['#7997F2', '#DCE8F2', '#7EBF8E', '#F2A766'],
    variations: { large: '/images/projects/dutch-house/dutch-house.png' },
  },
  {
    id: 'sample-shoes',
    title: 'Sample shoes',
    dominantColor: '#E8C29A',
    palette: ['#E8C29A', '#A0614A', '#4A4A4A'],
    variations: { large: '/images/projects/products-vector/products-vector.png' },
  },
];

// Square and wide cards, to check that each card keeps its image's shape.
export const sampleMixedIllustrations: IllustrationData[] = [
  ...sampleIllustrations,
  {
    id: 'sample-wide',
    title: 'Sample wide banner',
    dominantColor: '#2496ED',
    palette: ['#2496ED'],
    imageWidth: 750,
    imageHeight: 250,
    variations: { large: '/images/blog/docker-wsl/docker-wsl-cover.jpg' },
  },
  {
    id: 'sample-square',
    title: 'Sample square',
    dominantColor: '#E8C29A',
    palette: ['#E8C29A'],
    variations: { large: '/images/projects/pipes/pipes.png' },
  },
];
