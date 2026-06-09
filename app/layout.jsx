import "./globals.css";

export const metadata = {
  title: "Student Study Planner",
  description: "Timetable generator, assignment tracker, and exam countdown for college students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
