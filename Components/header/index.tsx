import Link from 'next/link'
import React from 'react'
import { ModeToggle } from '../mode'

const Header = () => {
  return (
    <header className='flex items-center justify-center gap-5 text-white bg-red-500 p-4'>
        <Link href="/">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/Contact">Contact</Link>
        <Link href="/Blog">Blog</Link>
        <Link href="/login">Login</Link>
        <ModeToggle/>
    </header>
  )
}

export default Header