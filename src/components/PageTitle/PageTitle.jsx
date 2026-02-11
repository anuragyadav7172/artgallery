'use client'
import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'

const PageTitle = ({ heading, text, path = "/", linkText }) => {
    return (
        <div className="my-8">
            <h2 className="text-3xl font-serif font-bold text-text-main mb-2">{heading}</h2>
            <div className="flex items-center gap-3 font-sans">
                <p className="text-text-secondary">{text}</p>
                <Link href={path} className="flex items-center gap-1 text-secondary hover:text-accent transition-colors text-sm font-medium">
                    {linkText} <ArrowRightIcon size={14} />
                </Link>
            </div>
        </div>
    )
}

export default PageTitle