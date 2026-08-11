import { useState, useEffect } from 'react';

/**
 * Custom hook to extract guest name from URL query parameters.
 * E.g., ?to=Ahmad+Fauzi or ?n=Ahmad+Fauzi
 */
export function useGuestName(defaultName = 'Tamu Undangan') {
  const [guestName, setGuestName] = useState(defaultName);

  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const toParam = searchParams.get('to') || searchParams.get('n') || searchParams.get('guest');
      
      if (toParam && toParam.trim() !== '') {
        setGuestName(toParam.trim());
      } else {
        setGuestName(defaultName);
      }
    } catch (e) {
      console.error('Failed to parse URL parameters', e);
      setGuestName(defaultName);
    }
  }, [defaultName]);

  return guestName;
}
