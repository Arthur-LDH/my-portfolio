'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import FrameLayout from '@/components/FrameLayout';
import CyberButton from '@/components/CyberButton';
import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';



export default function Home() {
  const router = useRouter();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.box', {
      scrollTrigger: {
        trigger: ".box",
        start: "top center",
        toggleActions: "restart pause reverse pause"
      },
      x: 300,
      rotation: 360,
      duration: 3
    });
  }, []);

  // const changingText = [
  //   // 'Arthur Le D\'Hervé',
  //   // 'Forger votre légende du web',
  //   // 'Concepteur Développeur Web',
  //   // 'Freelance',
  //   'Concepteur / Développeur Freelance',
  // ];

  // const [animatedTitle, setAnimatedTitle] = useState<string>(
  //   changingText[0] || ''
  // );

  // useEffect(() => {
  //   const letters = '01110111011001010110001001100011011000010110110001101001011000100111010101110010';

  //   const names = changingText
  //     .map((title) => title)
  //     .filter((title) => title !== null) as string[];
  //   let currentIndex = 0;

  //   function animateText(name: string) {
  //     let iteration = 0;
  //     let interval = setInterval(() => {
  //       let randomText = name
  //         .split('')
  //         .map((char, index) => {
  //           return index < iteration
  //             ? char
  //             : letters[Math.floor(Math.random() * letters.length)];
  //         })
  //         .join('');

  //       setAnimatedTitle(randomText);

  //       iteration += 0.5;

  //       if (iteration >= name.length) {
  //         clearInterval(interval);
  //         setTimeout(() => {
  //           currentIndex = (currentIndex + 1) % names.length;
  //           animateText(names[currentIndex]);
  //         }, 10000);
  //       }
  //     }, 30);

  //     return () => clearInterval(interval);
  //   }

  //   if (names.length > 0) animateText(names[currentIndex]);
  // }, []);

  return (
    <FrameLayout>
      <>
        {/* Hero Section - Full Width Background */}
        <section className="w-screen min-h-[100vh] relative left-1/2 right-1/2 -mx-[50vw] overflow-hidden">
          {/* Background Image */}
          <img
            src="/hero_section_bg_light.png"
            alt="Hero background"
            className="absolute inset-0 w-full h-full min-h-[100vh] object-cover object-center"
            style={{ objectFit: 'cover' }}
          />

          {/* Content Overlay */}
          <div className="relative z-10 before:absolute before:inset-0 before:bg-[url(/dots-grid-dark-coral.svg)] before:bg-repeat before:bg-[length:40px_40px] before:opacity-30 before:z-[-1]">

            {/* Hero Content */}
            <div className="max-w-[90vw] mx-auto px-6 py-12 md:py-8 min-h-[100vh] flex flex-col justify-center gap-16">

              <div className='w-fit mx-auto lg:-mt-24'>
                <h1 className="text-5xl md:text-8xl lg:text-14xl font-bolder font-t012 text-black uppercase text-center">
                     Webcalibur
                </h1>
                <h2 className='font-xeonic text-xs md:text-xl lg:text-2xl text-black text-center lg:text-right lg:-mt-12'>Concepteur / Développeur Freelance</h2>
              </div>
              
              <div className="flex gap-12 flex-wrap items-center justify-center md:pb-32 lg:pb-48">
                {/* <CyberButton
                  onClick={() => router.push('/projects')}
                  tag="PRJ_18"
                  primaryHue={45}
                  primaryLightness={50}
                  shadowPrimaryHue={20}
                  shadowSecondaryHue={60}
                  fontSize={18}
                  minWidth={200}
                  height={50}
                >
                  Mes Projets
                </CyberButton> */}
                <CyberButton
                  onClick={() => router.push('/contact')}
                  tag="CNT_85"
                  primaryHue={50}
                  primaryLightness={50}
                  shadowPrimaryHue={30}
                  shadowSecondaryHue={60}
                  fontSize={18}
                  minWidth={200}
                  height={50}
                >
                  Me Contacter
                </CyberButton>

              </div>

              <div className='hidden md:block absolute bottom-[1vh] left-[5vw]'>
                <p className='font-t012 text-8xl lg:text-10xl text-black opacity-80'>
                  Web
                </p>
              </div>

              <div className='hidden md:block absolute bottom-[1vh] right-[5vw]'>
                <p className='font-t012 text-8xl lg:text-10xl text-black opacity-80'>
                  Data
                </p>
              </div>

            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pt-12 pb-20 before:absolute before:inset-0 before:bg-[url(/dots-grid-dark-coral.svg)] before:bg-repeat before:bg-[length:40px_40px] before:opacity-30 before:z-[-1]">
          {/* Skills Section */}
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-white text-center mb-12 box">
              Technologies & Compétences
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Symfony', 'React', 'Next.js', 'TypeScript', 'PHP', 'Node.js', 'Tailwind', 'PostgreSQL'].map((skill) => (
                <div
                  key={skill}
                  className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 text-center hover:border-blue-500 transition"
                >
                  <span className="text-lg font-semibold text-white">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Un projet en tête ?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Discutons de votre prochain projet ensemble
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Démarrer un projet
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-800 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-400">
            <p>© 2025 - Tous droits réservés</p>
          </div>
        </footer>
      </>
    </FrameLayout>
  );
}