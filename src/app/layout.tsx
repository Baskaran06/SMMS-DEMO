import type { Metadata } from 'next';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/400-italic.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '../index.css';
import '../interior.css';
import '../homehero.css';
import { SiteFrame } from '../components/SiteFrame';

export const metadata: Metadata = {
  title: 'Shri Maruthi Matriculation Higher Secondary School | Krishnagiri',
  description:
    'Learn about Shri Maruthi Matriculation Higher Secondary School in V. Madepalli, Krishnagiri: its curriculum, campus, activities, results, admissions, and contact information.',
  icons: { icon: '/assets/brand/logo-footer.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
