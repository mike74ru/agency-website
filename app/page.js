import Head from 'next/head';
import { getServices, getProjects, getTeamMembers } from '../lib/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';

// В App Router компонент страницы может быть асинхронным
export default async function Home() {
  // Получаем данные напрямую в компоненте
  let services = [];
  let projects = [];
  let teamMembers = [];

  try {
    [services, projects, teamMembers] = await Promise.all([
      getServices(),
      getProjects(),
      getTeamMembers()
    ]);
  } catch (error) {
    console.error('Ошибка при загрузке данных:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Веб-агентство - Создаем цифровые решения</title>
        <meta name="description" content="Профессиональная разработка сайтов и приложений" />
      </Head>

      <Header />

      <main>
        {/* Герой секция */}
        <section className="bg-blue-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Создаем цифровые решения
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              которые работают на результат
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Наши проекты
            </button>
          </div>
        </section>

        {/* Услуги */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Наши услуги</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services && services.map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* Проекты */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Последние проекты</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects && projects.slice(0, 3).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="text-center mt-8">
              <a
                href="/portfolio"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Все проекты
              </a>
            </div>
          </div>
        </section>

        {/* Команда */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Наша команда</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers && teamMembers.map(member => (
                <div key={member.id} className="text-center">
                  <div className="bg-gray-200 rounded-full w-32 h-32 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gray-500">Фото</span>
                  </div>
                  <h3 className="text-xl font-bold">{member.title}</h3>
                  <p className="text-gray-600">{member.teamDetails?.position}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}