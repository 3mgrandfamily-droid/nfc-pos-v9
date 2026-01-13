// lib/storage.ts
export const saveToLocal = (key: string, data: any) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  } catch (error) {
    console.error("Error saving to LocalStorage:", error);
  }
};

export const getFromLocal = (key: string) => {
  try {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    }
  } catch (error) {
    console.error("Error loading from LocalStorage:", error);
    return null;
  }
};