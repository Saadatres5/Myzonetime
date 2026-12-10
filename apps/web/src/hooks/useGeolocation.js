import { useCallback, useEffect, useRef, useState } from 'react';

export function useGeolocation({ requestOnMount = true } = {}) {
  const [state, setState] = useState({
    latitude: null,
    longitude: null,
    error: null,
    loading: requestOnMount,
  });
  const mountedRef = useRef(false);
  const requestIdRef = useRef(0);

  const requestLocation = useCallback(() => {
    const requestId = ++requestIdRef.current;
    if (!navigator.geolocation) {
      setState({ latitude: null, longitude: null, error: 'Geolocation not supported', loading: false });
      return undefined;
    }

    setState(current => ({ ...current, error: null, loading: true }));
    const timeout = setTimeout(() => {
      if (mountedRef.current && requestIdRef.current === requestId) {
        requestIdRef.current += 1;
        setState(current => ({ ...current, loading: false, error: 'Location timeout' }));
      }
    }, 5000); // 5s timeout (was 20s — bad UX)

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        clearTimeout(timeout);
        if (mountedRef.current && requestIdRef.current === requestId) {
          setState({ latitude: coords.latitude, longitude: coords.longitude, error: null, loading: false });
        }
      },
      (err) => {
        clearTimeout(timeout);
        if (mountedRef.current && requestIdRef.current === requestId) {
          setState({ latitude: null, longitude: null, error: err.message, loading: false });
        }
      },
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 3_600_000 }
    );

    return () => {
      clearTimeout(timeout);
      if (requestIdRef.current === requestId) requestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (requestOnMount) return requestLocation();
    return undefined;
  }, [requestOnMount, requestLocation]);

  return { ...state, requestLocation };
}
