import React from 'react';
import Navigation from './Navigation';

interface FrameLayoutProps {
  children: React.ReactNode;
}

export default function FrameLayout({ children }: FrameLayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Outer Frame Container */}
      {/* <div className="relative h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] lg:h-[calc(100vh-3.5rem)] overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"> */}
        
        {/* Content Area with scroll */}
        {/* <div className="relative h-full overflow-y-auto overflow-x-hidden z-0">
          <div className="min-h-full">
            {children}
          </div>
        </div> */}
          
        {/* Scanlines Effect (subtle) */}
        {/* <div className="absolute inset-0 pointer-events-none opacity-5 z-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
          }}></div>
        </div> */}

        {/* Vignette Effect */}
        {/* <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black opacity-20 z-10"></div> */}

        <div className='fixed z-[1000] min-w-screen min-h-screen pointer-events-none'>

          <div id="frame_box" className='w-full h-full'>
            <div className='w-full h-[1.5em] bg-black absolute top-0'></div>
            <div className='w-full h-[1.5em] bg-black absolute bottom-0'></div>
            <div className='h-full w-[1.5em] bg-black absolute left-0'></div>
            <div className='h-full w-[1.5em] bg-black absolute right-0'></div>
          </div>

          {/* Corner Decorations (Black) */}
          <div id="corner-decorations" className='z-20 pointer-events-none'>
            {/* Corner Decorations - Top Left */}
            <div className="absolute top-0 left-0 mt-[1.5em] ml-[1.5em]">
              <svg className="w-[1em]" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 13.314c0-2.122.843-4.157 2.343-5.657l5.314-5.314A7.999 7.999 0 0 1 13.313 0H0v13.314Z" fill="#070707"/>
              </svg>
            </div>
          
            {/* Corner Decorations - Top Right */}
            <div className="absolute top-0 right-0 mt-[1.5em] mr-[1.5em]">
              <svg className="w-[1em]" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.313 13.314a8.001 8.001 0 0 0-2.342-5.657L5.656 2.343A7.998 7.998 0 0 0 0 0h13.313v13.314Z" fill="#070707"/>
              </svg>
            </div>
          
            {/* Corner Decorations - Bottom Left */}
            <div className="absolute bottom-0 left-0 mb-[1.5em] ml-[1.5em]">
              <svg className="w-[1em]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0c0 2.122.843 4.156 2.343 5.657l5.314 5.313a7.999 7.999 0 0 0 5.656 2.344H0V0Z" fill="#070707"/>
              </svg>
            </div>
          
            {/* Corner Decorations - Bottom Right */}
            <div className="absolute bottom-0 right-0 mb-[1.5em] mr-[1.5em]">
              <svg className="w-[1em]" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.313 0a8.001 8.001 0 0 1-2.342 5.657L5.656 10.97A7.999 7.999 0 0 1 0 13.314h13.313V0Z" fill="#070707"/>
              </svg>
            </div>
          </div>

          {/* Side Cutouts */}
          <div id="corner-cutout" className='z-20 pointer-events-none'>
            {/* Right Side Cutout */}
            <div className='hidden md:block absolute top-1/2 -translate-y-1/2 right-0 mr-[1.4em]'>
              <svg className="w-[1.1em] h-[37vh]" viewBox="0 0 20 401" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M20 400.314a8 8 0 0 0-2.343-5.657L2.343 379.343A8 8 0 0 1 0 373.686V27.314c0-2.122.843-4.157 2.343-5.657L17.657 6.343A8.001 8.001 0 0 0 20 .686v399.628Z" fill="#070707"/>
              </svg>
            </div>

            {/* Left Side Cutout */}
            <div className='hidden md:block absolute top-1/2 -translate-y-1/2 left-0 ml-[1.4em]'>
              <svg className="w-[1.1em] h-[37vh]" viewBox="0 0 20 401" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M0 400.314a8 8 0 0 1 2.343-5.657L17.657 379.343A8 8 0 0 0 20 373.686V27.314c0-2.122-.843-4.157-2.343-5.657L2.343 6.343A8.001 8.001 0 0 1 0 .686v399.628Z" fill="#070707"/>
              </svg>
            </div>

            {/* Top Side Cutout */}
            <div className='hidden md:block absolute top-0 left-1/2 -translate-x-1/2 mt-[1.4em]'>
              <svg className="w-[21vw] h-[1.1em]" viewBox="0 0 401 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M400.314 0a8 8 0 0 0-5.657 2.343L379.343 17.657A8 8 0 0 1 373.686 20H27.314c-2.122 0-4.157-.843-5.657-2.343L6.343 2.343A8.001 8.001 0 0 0 .686 0h399.628Z" fill="#070707"/>
              </svg>
            </div>

            {/* Bottom Side Cutout */}
            <div className='hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 mb-[1.4em]'>
              <svg className="w-[21vw] h-[1.1em]" viewBox="0 0 401 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M400.314 20a8 8 0 0 1-5.657-2.343L379.343 2.343A8 8 0 0 0 373.686 0H27.314c-2.122 0-4.157.843-5.657 2.343L6.343 17.657A8.001 8.001 0 0 1 .686 20h399.628Z" fill="#070707"/>
              </svg>
            </div>
          </div>

          {/* Version Number */}
          <div className="absolute bottom-3 left-3 mb-[2em] ml-[2em] text-[10px] md:text-xs text-gray-500 font-mono z-30 pointer-events-none">
            v1.0
          </div>

          {/* White Corner Decorations (Outside) */}
          <div id="corner-decorations-outside" className="z-40 pointer-events-none">
            {/* White Corner Decoration - Top Left */}
            <div className='absolute top-0 left-0 mt-[0.69em] ml-[0.69em]'>
              <svg className="w-[0.69em]" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M0 9.5a.5.5 0 0 0 1 0v-4A4.5 4.5 0 0 1 5.5 1h4a.5.5 0 0 0 0-1H1a1 1 0 0 0-1 1v8.5Z" fill="#FEF6F1"/>
              </svg>
            </div>
            
            {/* White Corner Decoration - Top Right */}
            <div className='fixed top-2 right-2 md:top-3 md:right-3 lg:top-4 lg:right-4'>
              <svg className="w-[0.69em]" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M10 9.5a.5.5 0 0 1-1 0v-4A4.5 4.5 0 0 0 4.5 1h-4a.5.5 0 0 1 0-1H9a1 1 0 0 1 1 1v8.5Z" fill="#FEF6F1"/>
              </svg>
            </div>
            
            {/* White Corner Decoration - Bottom Left */}
            <div className='fixed bottom-2 left-2 md:bottom-3 md:left-3 lg:bottom-4 lg:left-4'>
              <svg className="w-[0.69em]" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M0 .5a.5.5 0 0 1 1 0v4A4.5 4.5 0 0 0 5.5 9h4a.5.5 0 0 1 0 1H1a1 1 0 0 1-1-1V.5Z" fill="#FEF6F1"/>
              </svg>
            </div>
            
            {/* White Corner Decoration - Bottom Right */}
            <div className='fixed bottom-2 right-2 md:bottom-3 md:right-3 lg:bottom-4 lg:right-4'>
              <svg className="w-[0.69em]" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M10 .5a.5.5 0 0 0-1 0v4A4.5 4.5 0 0 1 4.5 9h-4a.5.5 0 0 0 0 1H9a1 1 0 0 0 1-1V.5Z" fill="#FEF6F1"/>
              </svg>
            </div>
          </div>

          <div className='hidden md:block absolute left-1/2 mt-[1em] -translate-x-1/2 z-30 block'>
            <p className='font-xeonic text-xs tracking-[2.5] text-pastel-yellow'>
              Webcalibur
            </p>
          </div>
        </div>

        {/* Content Area */}
        <main className="">
          {children}
        </main>

      </div>
    // </div>
  );
}