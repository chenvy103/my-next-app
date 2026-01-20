import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Account Management',
  description: 'Discover how to effectively utilize the Account Management page for account details, and user preferences.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-6 md:p-12">{children}</div>
  );
}
