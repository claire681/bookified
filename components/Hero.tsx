import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
    return (
        <section className="wrapper mt-10">
            <div className="library-hero-card">
                <div className="library-hero-content">
                    <div className="library-hero-text">
                        <h1 className="library-hero-title">Your Library</h1>
                        <p className="library-hero-description">
                            Manage your collection, upload new books, and transform your reading experience with AI-powered conversations.
                        </p>
                        <Link href="/books/new" className="library-cta-primary">
                            Add New Book
                        </Link>
                    </div>

                    <div className="library-hero-illustration">
                        <Image
                            src="/assets/hero-illustration.png"
                            alt="Vintage books and a globe illustration"
                            width={300}
                            height={225}
                            className="object-contain"
                        />
                    </div>

                    <div className="library-hero-illustration-desktop">
                        <Image
                            src="/assets/hero-illustration.png"
                            alt="Vintage books and a globe illustration"
                            width={400}
                            height={300}
                            className="object-contain"
                        />
                    </div>

                    <div className="flex-1 max-w-full lg:max-w-[320px] z-10">
                        <div className="library-steps-card">
                            <div className="space-y-4">
                                <div className="library-step-item">
                                    <div className="library-step-number">1</div>
                                    <div className="flex flex-col">
                                        <h3 className="library-step-title">Upload a Book</h3>
                                        <p className="library-step-description">Add your favorite PDFs to your digital library.</p>
                                    </div>
                                </div>
                                <div className="library-step-item">
                                    <div className="library-step-number">2</div>
                                    <div className="flex flex-col">
                                        <h3 className="library-step-title">AI Processing</h3>
                                        <p className="library-step-description">We process your book to enable smart conversations.</p>
                                    </div>
                                </div>
                                <div className="library-step-item">
                                    <div className="library-step-number">3</div>
                                    <div className="flex flex-col">
                                        <h3 className="library-step-title">Start Chatting</h3>
                                        <p className="library-step-description">Ask questions and voice chat with your books.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div>

            </div>
        </section>
    )
}

export default Hero
