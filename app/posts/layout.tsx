import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Posts',
  description: 'Manage posts for your group, share your posts on your SNS account, customize your SNS Feed by...',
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
