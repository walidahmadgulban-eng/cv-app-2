export const metadata = {
  title: "AI CV Tailoring Tool",
  description: "Generate tailored CVs using AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Arial, sans-serif', background: '#f9fafb' }}>
        {children}
      </body>
    </html>
  );
}
