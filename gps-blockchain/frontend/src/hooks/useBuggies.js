import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export const useBuggies = () => {
    const [buggies, setBuggies] = useState([]);
    const [config, setConfig] = useState({ contractAddress: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchConfig = useCallback(async () => {
        try {
            const response = await axios.get(`${API_BASE}/config`);
            if (response.data.success) {
                setConfig({ contractAddress: response.data.contractAddress });
            }
        } catch (err) {
            console.error('Error fetching config:', err);
        }
    }, []);

    const fetchBuggies = useCallback(async () => {
        try {
            const response = await axios.get(`${API_BASE}/buggies`);
            if (response.data.success) {
                setBuggies(response.data.data);
            }
            setError(null);
        } catch (err) {
            console.error('Error fetching buggies:', err);
            setError('Connection lost. Reconnecting...');
        } finally {
            setLoading(false);
        }
    }, []);

    const registerBuggie = async (formData) => {
        try {
            const response = await axios.post(`${API_BASE}/register`, formData);
            await fetchBuggies();
            return response.data;
        } catch (err) {
            throw err.response?.data?.message || err.message;
        }
    };

    const deleteBuggie = async (id) => {
        try {
            const response = await axios.delete(`${API_BASE}/buggies/${id}`);
            await fetchBuggies();
            return response.data;
        } catch (err) {
            throw err.response?.data?.message || err.message;
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const response = await axios.patch(`${API_BASE}/buggies/${id}/status`, { status });
            await fetchBuggies();
            return response.data;
        } catch (err) {
            throw err.response?.data?.message || err.message;
        }
    };

    useEffect(() => {
        fetchConfig();
        fetchBuggies();
        const interval = setInterval(fetchBuggies, 3000); // Poll every 3 seconds
        return () => clearInterval(interval);
    }, [fetchBuggies, fetchConfig]);

    return { buggies, config, loading, error, registerBuggie, deleteBuggie, updateStatus, refresh: fetchBuggies };
};
