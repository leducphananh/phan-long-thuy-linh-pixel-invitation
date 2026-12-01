import type { Metadata, Viewport } from 'next';
import { Chakra_Petch, Lora, Press_Start_2P } from 'next/font/google';
import './globals.css';

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pixel-en',
  display: 'swap',
});

const chakraPetch = Chakra_Petch({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700'],
  variable: '--font-pixel-vi',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-story',
  display: 'swap',
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://phan-long-thuy-linh.vercel.app'
).replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Thiệp Cưới Pixel — Phan Long & Thuỳ Linh | 24.12.2026',
  description:
    'Trân trọng kính mời Quý khách bước vào hành trình pixel 16-bit và chung vui ngày lễ thành hôn của Lê Đức Phan Long & Nguyễn Thị Thuỳ Linh (24/12/2026 tại Sơn Đồng, Hà Nội).',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Thiệp Cưới Online — Phan Long & Thuỳ Linh | 24.12.2026',
    description:
      'Trân trọng kính mời Quý khách khám phá câu chuyện tình yêu pixel 16-bit và đến chung vui ngày hạnh phúc của Phan Long & Thuỳ Linh (24/12/2026).',
    url: `${SITE_URL}/`,
    siteName: 'Thiệp Cưới Pixel — Phan Long & Thuỳ Linh',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: `${SITE_URL}/images/wedding/_DSC3182.jpg`,
        secureUrl: `${SITE_URL}/images/wedding/_DSC3182.jpg`,
        width: 1920,
        height: 1280,
        type: 'image/jpeg',
        alt: 'Thiệp Cưới Phan Long & Thuỳ Linh — 24 Tháng 12, 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Cưới Online — Phan Long & Thuỳ Linh | 24.12.2026',
    description:
      'Trân trọng kính mời Quý khách khám phá câu chuyện tình yêu pixel 16-bit và đến chung vui ngày hạnh phúc của Phan Long & Thuỳ Linh (24/12/2026).',
    images: [`${SITE_URL}/images/wedding/_DSC3182.jpg`],
  },
};

export const viewport: Viewport = {
  themeColor: '#231917',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${pressStart2P.variable} ${chakraPetch.variable} ${lora.variable} scroll-smooth`}
    >
      <body className="bg-[#231917] text-[#3D2B24] antialiased selection:bg-[#F7B2C4] selection:text-[#3D2B24]">
        {children}
      </body>
    </html>
  );
}
