import './globals.css'

export const metadata = {
  title: 'GPS Tracker',
  description: 'Real-time vehicle tracking system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}