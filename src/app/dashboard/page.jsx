'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DashboardPage = () => {
    const pathname = usePathname();
    // const priceChangeHref = pathname.endsWith('/')
    // // What does `pathname.endsWith('/')` do?
    // /*
    // `pathname.endsWith('/')` checks if the current URL path ends with a forward slash ('/'). This is important for constructing the correct URL for the "PriceChange" page. If the pathname already ends with a '/', we can directly append "PriceChange" to it. If it doesn't, we need to add a '/' before appending "PriceChange" to ensure the URL is correctly formed.    
    // */

    //     ? `${pathname}PriceChange`
    //     : `${pathname}/PriceChange`;

    return (
        <div className="flex flex-1 flex-col h-full items-center">
            <h2 className="text-2xl font-extrabold m-4">
                The Dashboard is under construction. Please check back later.
            </h2>
            <Link href={`${pathname}/PriceChange/`}>See overnight price changes</Link>
        </div>
    );
};

export default DashboardPage;