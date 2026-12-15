import ContinuousPortfolioPage from '@/components/ContinuousPortfolioPage';

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://wernerpj1.github.io/#profilepage',
  url: 'https://wernerpj1.github.io/',
  name: 'Werner Jacob — Especialista em Inteligência Artificial, Agentes de IA & Arquitetura de Sistemas',
  inLanguage: 'pt-BR',
  mainEntity: {
    '@id': 'https://wernerpj1.github.io/#person',
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <ContinuousPortfolioPage />
    </>
  );
}
