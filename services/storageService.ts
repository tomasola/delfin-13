import { ScanRecord } from '../types';

const STORAGE_KEY = 'industrial_scanner_records_v1';

export const getRecords = (): ScanRecord[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error reading from storage", e);
    return [];
  }
};

export const saveRecord = (record: ScanRecord): void => {
  const records = getRecords();
  // Prepend new record
  const updatedRecords = [record, ...records];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));
  } catch (e) {
    console.error("Storage quota exceeded possibly", e);
    alert("Error: Almacenamiento lleno. Intente borrar registros antiguos.");
  }
};

export const updateRecord = (updatedRecord: ScanRecord): void => {
  const records = getRecords();
  const index = records.findIndex(r => r.id === updatedRecord.id);
  if (index !== -1) {
    records[index] = updatedRecord;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }
};

export const deleteRecord = (id: string): ScanRecord[] => {
  const records = getRecords();
  const updated = records.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const importData = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, jsonString);
      return true;
    }
    return false;
  } catch (e) {
    return false;
  }
};

export const clearAllData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};