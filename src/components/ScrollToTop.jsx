import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  // Current URL ka path
  const { pathname } = useLocation();

  // Jab bhi path badle, page ko upar le jao
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Ye component kuch dikhata nahi
  return null;
}

export default ScrollToTop;