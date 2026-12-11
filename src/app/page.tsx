import { ROUTE_METADATA } from '../data/routeMetadata';
import { HomePage } from '../site-pages/HomePage';

export const metadata = ROUTE_METADATA.home;

export default function Page() {
  return <HomePage />;
}
