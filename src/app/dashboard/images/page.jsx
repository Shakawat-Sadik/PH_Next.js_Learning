import React from 'react';
import Image from 'next/image';
import { Suspense } from 'react';
// import hills from "https://unsplash.com/photos/sandy-beach-with-waves-between-green-mountains-w27Tsl85ljQ";

const ImagesPage = () => {
    return (
        <div className="flex flex-col flex-1 h-full items-center justify-center">
            <Suspense fallback={<span className="loading loading-infinity loading-sm"></span>}>
                <Image src="https://images.unsplash.com/photo-1765316007471-f2f6c1d1893c" alt="Islands" width="480" height="840"/>
            </Suspense>
        </div>
    );
};

export default ImagesPage;