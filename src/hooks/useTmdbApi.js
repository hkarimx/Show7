import { useState, useEffect, useCallback } from 'react';

export const useTmdbApi = (apiFunction, params = {}, dependencies = []) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await apiFunction(params);
            setData(result);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, [apiFunction, JSON.stringify(params), ...dependencies]);

    useEffect(() => {
        void fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
};
