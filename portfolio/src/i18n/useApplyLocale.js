import { useEffect } from 'react';
export const useApplyLocale = () => {
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.title = 'Inshaf Razmi — Full-Stack Developer';
  }, []);
};
