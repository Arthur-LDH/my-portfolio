import Link from 'next/link';
import FrameLayout from '@/components/FrameLayout';

export default function Home() {
  return (
    <FrameLayout>
      <div>
      <main className="max-w-6xl mx-auto px-6 pt-12 pb-20">

        {/* Hero Section */}
        <div className="flex flex-col items-center text-center h-[100vh]">
          <div className="mb-8">
            <span className="text-blue-400 text-sm font-semibold tracking-wide uppercase">
              Développeur Full-Stack
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Bonjour, je suis
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              Arthur Le D'Hervé
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl mb-12">
            Développeur freelance passionné par la création d'applications web modernes 
            et performantes.
          </p>

          <div className="flex gap-4">
            <Link 
              href="/projects"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Voir mes projets
            </Link>
            <Link 
              href="/contact"
              className="px-8 py-4 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition border border-gray-700"
            >
              Me contacter
            </Link>
          </div>
        </div>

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
    </FrameLayout>
  );
}