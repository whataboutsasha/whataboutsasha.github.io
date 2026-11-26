import StyledComponentsRegistry from "@/lib/registry";
import './globals.css';
import localFont from 'next/font/local';
import { seo } from '@/content/site';

const apfel = localFont({
  src: [
    { path: './fonts/apfel-grotezk/ApfelGrotezk-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/apfel-grotezk/ApfelGrotezk-Fett.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-apfel',
  display: 'swap',
});

// Title font: Comic CAT by Vitaly Lazarenko (free, see fonts/comic-cat/LICENSE.txt).
// One weight only; Latin subset converted to woff2.
const comicCat = localFont({
  src: './fonts/comic-cat/ComicCAT.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-comic',
  display: 'swap',
});

export const metadata = {
  title: seo.title,
  description: seo.description,
};

// Tints the browser's toolbar on phones to match the page background (--bg)
export const viewport = {
  themeColor: '#f3f3f5', // same as --bg in globals.css
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${apfel.variable} ${comicCat.variable}`}>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
