import { createFileRoute } from '@tanstack/react-router';
import { OurFarmPage, pageHead } from '../components/farm-site';
export const Route = createFileRoute('/our-farm')({ head: () => pageHead('Our Farm', 'Meet Ang and Al and discover life at Hillbilly Heaven farm in Schoharie, New York.'), component: OurFarmPage });
