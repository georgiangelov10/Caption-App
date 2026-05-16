import './globals.css';

export const metadata = {
  title: 'AI Caption Studio',
  description: 'Generate social media captions with OpenAI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
