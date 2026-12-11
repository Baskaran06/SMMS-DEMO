import type { Metadata } from 'next';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/oswald/500.css';
import '@fontsource/oswald/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '../index.css';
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
