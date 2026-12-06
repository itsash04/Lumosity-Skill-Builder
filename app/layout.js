import './globals.css';

export const metadata = {
  title: 'Lumosity Skill Builder — UX Case Study',
  description:
    'A UX and educational technology case study by Aishwaryaa Shree Muralitharan: teaching spatial grouping and spatial mapping through a five-minute Skill Builder experience for Memory Matrix.',
  applicationName: 'Lumosity Skill Builder Portfolio',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  keywords: [
    'UX design',
    'educational technology',
    'Lumosity',
    'Memory Matrix',
    'spatial memory',
    'case study',
    'Aishwaryaa Shree Muralitharan',
  ],
  openGraph: {
    title: 'Lumosity Skill Builder — UX Case Study',
    description:
      'From remembering tiles to learning how to remember. Explore the research, design process, prototypes and user testing.',
    type: 'website',
    images: ['/images/hifi-learning-flow.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumosity Skill Builder — UX Case Study',
    description: 'A five-minute micro-lesson for spatial grouping and spatial mapping.',
    images: ['/images/hifi-learning-flow.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fff8f1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
