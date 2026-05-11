import { LogisticsDocument } from "./documentGenerator";

const STORAGE_KEY = "shunjie_history";
const MAX_HISTORY = 100;

export interface HistoryRecord {
  id: string;
  document: LogisticsDocument;
  createdAt: number;
}

export const saveToHistory = (document: LogisticsDocument): void => {
  const history = getHistory();
  const record: HistoryRecord = {
    id: generateId(),
    document,
    createdAt: Date.now(),
  };
  history.unshift(record);
  if (history.length > MAX_HISTORY) {
    history.pop();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getHistory = (): HistoryRecord[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const deleteFromHistory = (id: string): void => {
  const history = getHistory();
  const filtered = history.filter((record) => record.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
};
