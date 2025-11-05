import "./globals.css";

export const metadata = {
  title: "Lextorah Course Enrollment",
  description: "Responsive course enrollment prototype with AI tutor recommendations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
