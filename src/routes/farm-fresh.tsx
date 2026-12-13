import { createFileRoute } from '@tanstack/react-router';
import { FarmFreshPage, pageHead } from '../components/farm-site';
export const Route = createFileRoute('/farm-fresh')({ head: () => pageHead('Farm Fresh', 'Discover free-range eggs and farm-raised beef, pork, and lamb at the Hillbilly Heaven farm store.'), component: FarmFreshPage });
