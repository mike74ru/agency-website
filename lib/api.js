import { GraphQLClient } from 'graphql-request';

// Создаем клиент для подключения к вашему WordPress
const client = new GraphQLClient(process.env.WORDPRESS_API_URL);

// Функция для получения услуг
export async function getServices() {
  const query = `
    query GetServices {
      services {
        nodes {
          id
          title
          content
          serviceDetails {
            shortDescription
            serviceIcon
          }
        }
      }
    }
  `;
  
  try {
    const data = await client.request(query);
    return data.services.nodes;
  } catch (error) {
    console.error('Ошибка при получении услуг:', error);
    return [];
  }
}

// Функция для получения проектов
export async function getProjects() {
  const query = `
    query GetProjects {
      projects {
        nodes {
          id
          title
          excerpt
          projectDetails {
            projectUrl
            clientName
            projectYear
          }
        }
      }
    }
  `;
  
  try {
    const data = await client.request(query);
    return data.projects.nodes;
  } catch (error) {
    console.error('Ошибка при получении проектов:', error);
    return [];
  }
}

// Функция для получения команды
export async function getTeamMembers() {
  const query = `
    query GetTeamMembers {
      teamMembers {
        nodes {
          id
          title
          teamDetails {
            position
          }
        }
      }
    }
  `;
  
  try {
    const data = await client.request(query);
    return data.teamMembers.nodes;
  } catch (error) {
    console.error('Ошибка при получении команды:', error);
    return [];
  }
}