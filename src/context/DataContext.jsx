import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('portfolioData_v11');
        // Deep merge could be better but for now simple replacement or init
        return saved ? JSON.parse(saved) : initialData;
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        localStorage.setItem('portfolioData_v11', JSON.stringify(data));
    }, [data]);

    const updateSection = (section, content) => {
        setData(prev => ({
            ...prev,
            [section]: content
        }));
    };

    const updateNestedItem = (section, id, newItem) => {
        setData(prev => ({
            ...prev,
            [section]: prev[section].map(i => i.id === id ? newItem : i)
        }));
    };

    const addNestedItem = (section, item) => {
        setData(prev => ({
            ...prev,
            [section]: [...prev[section], { ...item, id: Date.now() }]
        }));
    };

    const deleteNestedItem = (section, id) => {
        setData(prev => ({
            ...prev,
            [section]: prev[section].filter(i => i.id !== id)
        }));
    };

    // Function to reset data to initial
    const resetData = () => {
        setData(initialData);
    };

    return (
        <DataContext.Provider value={{
            data,
            loading,
            updateSection,
            updateNestedItem,
            addNestedItem,
            deleteNestedItem,
            resetData
        }}>
            {children}
        </DataContext.Provider>
    );
};
