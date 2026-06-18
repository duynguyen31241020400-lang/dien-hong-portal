import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diên Hồng Unified Portal',
  description:
    'Một hệ thống - Nhiều vai trò - Một dòng chăm sóc liên tục',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
