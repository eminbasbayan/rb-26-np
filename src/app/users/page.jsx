import Link from 'next/link';
import React from 'react';

export const metadata = {
  title: 'Users Page',
  description: 'Bu projenin kullanıcılarının bulunduğu sayfa!',

  keywords: ['users', 'kullanıcılar', 'nextjs', 'seo'],

  authors: [
    {
      name: 'Emin',
      url: 'https://example.com',
    },
  ],

  creator: 'Emin',
  publisher: 'Bilgen Yazılım',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: 'https://example.com/users',
  },

  openGraph: {
    title: 'Users Page',
    description: 'Bu projenin kullanıcılarının bulunduğu sayfa!',
    url: 'https://example.com/users',
    siteName: 'My Website',
    images: [
      {
        url: 'https://example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Users Page',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Users Page',
    description: 'Bu projenin kullanıcılarının bulunduğu sayfa!',
    images: ['https://example.com/og-image.jpg'],
  },

  category: 'Technology',
};

const UsersPage = () => {
  return (
    <div>
      <h1>UsersPage</h1>
      <br />
      <br />
      <br />
      <br />
      <Link href="/users/eminbasbayan">Kullanıcı Detayına Git</Link>
    </div>
  );
};

export default UsersPage;
