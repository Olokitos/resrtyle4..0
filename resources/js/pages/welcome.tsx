import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
                {/* Navigation */}
                <nav className="flex items-center justify-between p-6 lg:px-8">
                    <div className="flex lg:flex-1">
                        <Link href="/" className="-m-1.5 p-1.5">
                            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                                Restyle
                            </span>
                        </Link>
                    </div>
                    <div className="flex lg:flex-1 lg:justify-end space-x-4">
                        <Link href="/login">
                            <Button variant="ghost" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400">
                                Log in
                            </Button>
                        </Link>
                        <Link href="/register">
                            <Button className="bg-green-600 hover:bg-green-700 text-white">
                                Register
                            </Button>
                        </Link>
                    </div>
                </nav>

                {/* Hero Section */}
                <div className="relative isolate px-6 pt-14 lg:px-8">
                    <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
                        <div className="text-center">
                            {/* Main Header */}
                            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
                                Wear More, Waste Less.
                            </h1>
                            
                            {/* Subheading */}
                            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 sm:text-xl lg:text-2xl max-w-2xl mx-auto">
                                Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.
                            </p>
                            
                            {/* Action Buttons */}
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                <Link href="/register">
                                    <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
                                        Get Started
                                    </Button>
                                </Link>
                                <Link href="#learn-more" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors">
                                    Learn more <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Learn More Section */}
                <div id="learn-more" className="py-24 sm:py-32 bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                                Transform Your Wardrobe
                            </h2>
                            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                                Discover sustainable fashion solutions that help you make the most of your existing wardrobe while reducing waste.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}