import { useEffect } from 'react';
import { SITE_CONFIG } from '../utils/config';

const DEFAULT_DESCRIPTION =
  'Explore Sri Lanka with SL Tours — tailor-made 1-day to 7-day private tours, wildlife safaris, hill country train rides, and golden beaches.';

const usePageMeta = ({ title, description = DEFAULT_DESCRIPTION, jsonLd = null }) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_CONFIG.brandName}` : SITE_CONFIG.brandName;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    const existingScript = document.getElementById('page-json-ld');
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'page-json-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById('page-json-ld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, jsonLd]);
};

export default usePageMeta;
