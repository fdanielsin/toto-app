import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Todo App - Stay organized and productive',
  description: 'A modern, accessible todo application built with Next.js 15, TypeScript, and Tailwind CSS. Organize your tasks, track your progress, and boost your productivity.',
  keywords: 'todo, tasks, productivity, organization, task management',
  authors: [{ name: 'Claude Code Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}