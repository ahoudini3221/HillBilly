import { createFileRoute } from '@tanstack/react-router';
import { GalleryPage, pageHead } from '../components/farm-site';
export const Route = createFileRoute('/gallery')({ head: () => pageHead('Life Around the Farm', 'Explore real photos of our animals, farm store, and daily life at Hillbilly Heaven.'), component: GalleryPage });
