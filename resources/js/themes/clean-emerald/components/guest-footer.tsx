import { SiteConfig } from '@/types';
import { usePage } from '@inertiajs/react';

const GuestFooter = () => {
    const { siteConfig } = usePage<{ siteConfig: SiteConfig | null }>().props;

    return (
        <footer className="border-t border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mt-12 border-t border-gray-100 pt-6 dark:border-gray-800">
                    <p className="text-center text-xs text-gray-400 dark:text-gray-600">
                        &copy; {new Date().getFullYear()}{' '}
                        {siteConfig?.identity.name}. Hak cipta dilindungi.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default GuestFooter;
