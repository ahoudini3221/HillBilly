import { createFileRoute } from '@tanstack/react-router';
import { HomePage, pageHead } from '../components/farm-site';
export const Route = createFileRoute('/')({ head: () => pageHead('Farm Fresh & Country Good', 'Visit Hillbilly Heaven in Schoharie, New York for free-range eggs, farm-raised beef, pork, and lamb, and a warm country welcome.'), component: HomePage });
