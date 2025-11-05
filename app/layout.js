import './globals.css'

export const metadata = {
  title: 'Katazoom Vehicle Wrap Quote',
  description: 'Get an instant quote for your vehicle wrap',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
