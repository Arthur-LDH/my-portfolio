'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import FrameLayout from '@/components/FrameLayout';
import CyberButton from '@/components/CyberButton';
import { useState, useEffect } from 'react';
import gsap from 'gsap';

export default function Home() {
  const router = useRouter();

  const changingText = [
    // 'Arthur Le D\'Hervé',
    // 'Forger votre légende du web',
    // 'Concepteur Développeur Web',
    // 'Freelance',
    'Webcalibur',
  ];

  const [animatedTitle, setAnimatedTitle] = useState<string>(
    changingText[0] || ''
  );

  useEffect(() => {
    const letters = '01110111011001010110001001100011011000010110110001101001011000100111010101110010';

    const names = changingText
      .map((title) => title)
      .filter((title) => title !== null) as string[];
    let currentIndex = 0;

    function animateText(name: string) {
      let iteration = 0;
      let interval = setInterval(() => {
        let randomText = name
          .split('')
          .map((char, index) => {
            return index < iteration
              ? char
              : letters[Math.floor(Math.random() * letters.length)];
          })
          .join('');

        setAnimatedTitle(randomText);

        iteration += 0.5;

        if (iteration >= name.length) {
          clearInterval(interval);
          setTimeout(() => {
            currentIndex = (currentIndex + 1) % names.length;
            animateText(names[currentIndex]);
          }, 10000);
        }
      }, 30);

      return () => clearInterval(interval);
    }

    if (names.length > 0) animateText(names[currentIndex]);
  }, []);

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
          <div className="relative z-10">

            {/* Hero Content */}
            <div className="max-w-[90vw] mx-auto px-6 pt-12 min-h-[100vh] flex flex-col items-center text-center justify-around">

              <h1 className="text-4xl md:text-8xl lg:text-15xl font-bolder mb-6 font-t012 text-black uppercase">
                  {animatedTitle}
              </h1>

              <div className="flex gap-4 flex-wrap justify-center">
                <CyberButton
                  onClick={() => router.push('/projects')}
                  tag="PRJ_18"
                  primaryHue={195}
                  primaryLightness={50}
                  shadowPrimaryHue={180}
                  shadowSecondaryHue={60}
                  fontSize={18}
                  minWidth={200}
                  height={50}
                >
                  Mes Projets
                </CyberButton>
                <CyberButton
                  onClick={() => router.push('/contact')}
                  tag="CNT_85"
                  primaryHue={270}
                  primaryLightness={50}
                  shadowPrimaryHue={180}
                  shadowSecondaryHue={60}
                  fontSize={18}
                  minWidth={200}
                  height={50}
                >
                  Me Contacter
                </CyberButton>
              </div>
            </div>
          </div>
        </section>

        <div>
        <main className="max-w-6xl mx-auto px-6 pt-12 pb-20">
          {/* Skills Section */}
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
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
        </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-400">
          <p>© 2025 - Tous droits réservés</p>
        </div>
      </footer>
        </div>
      </>
    </FrameLayout>
  );
}