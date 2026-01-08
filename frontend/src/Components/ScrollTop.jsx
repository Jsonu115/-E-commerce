import React from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
function ScrollTop() {
    const location = useLocation();
    const pathname = location.pathname;
    const search = location.search;

    useEffect(() => {
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'})
    }, [pathname, search])

  return null;
}

export default ScrollTop