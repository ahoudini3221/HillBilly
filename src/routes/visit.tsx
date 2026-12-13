import { createFileRoute } from '@tanstack/react-router';
import { VisitPage, pageHead } from '../components/farm-site';
export const Route = createFileRoute('/visit')({ head: () => pageHead('Visit the Farm Store', 'Find Hillbilly Heaven at 124 Murphy Road, Schoharie, NY. Get directions and call Ang or Al to plan your visit.'), component: VisitPage });
