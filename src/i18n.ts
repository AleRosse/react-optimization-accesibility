import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          title: 'Rick and Morty Characters',
          subtitle: 'Explore characters from the multiverse',
          searchPlaceholder: 'Search characters...',
          noResults: 'No characters found',
          error: 'Error',
          loading: 'Loading...',
          adventure: 'Adventure Awaits!',
          discover: 'Discover more characters from the infinite multiverse of Rick and Morty',
          powered: 'Powered by Rick and Morty API',
        },
      },
      es: {
        translation: {
          title: 'Personajes de Rick y Morty',
          subtitle: 'Explora personajes del multiverso',
          searchPlaceholder: 'Buscar personajes...',
          noResults: 'No se encontraron personajes',
          error: 'Error',
          loading: 'Cargando...',
          adventure: '¡La aventura te espera!',
          discover: 'Descubre más personajes del infinito multiverso de Rick y Morty',
          powered: 'Desarrollado por la API de Rick y Morty',
        },
      },
    },
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage', 'cookie'],
    },
  });

export default i18n;
