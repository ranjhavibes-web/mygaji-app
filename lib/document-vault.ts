import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

export type DocumentType = 'passport' | 'visa' | 'work_permit' | 'other';

export interface Document {
  id: string;
  type: DocumentType;
  title: string;
  expiryDate?: string; // ISO date format: YYYY-MM-DD
  uploadDate: string;
  photoUri: string; // Local file URI
  notes?: string;
}

export interface DocumentVault {
  documents: Document[];
}

const VAULT_KEY = 'mygaji_document_vault';
const DOCUMENTS_DIR = `${FileSystem.documentDirectory || ''}mygaji_documents/`;

/**
 * Initialize the documents directory
 */
export async function initializeVault(): Promise<void> {
  try {
    const dirInfo = await FileSystem.getInfoAsync(DOCUMENTS_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(DOCUMENTS_DIR, { intermediates: true });
    }
  } catch (error) {
    console.error('Failed to initialize vault:', error);
  }
}

/**
 * Get all documents from vault
 */
export async function getAllDocuments(): Promise<Document[]> {
  try {
    const data = await AsyncStorage.getItem(VAULT_KEY);
    if (!data) return [];
    const vault: DocumentVault = JSON.parse(data);
    return vault.documents || [];
  } catch (error) {
    console.error('Failed to get documents:', error);
    return [];
  }
}

/**
 * Add a new document to vault
 */
export async function addDocument(document: Omit<Document, 'id' | 'uploadDate'>): Promise<Document> {
  try {
    await initializeVault();

    const newDocument: Document = {
      ...document,
      id: `doc_${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
    };

    const documents = await getAllDocuments();
    documents.push(newDocument);

    await AsyncStorage.setItem(VAULT_KEY, JSON.stringify({ documents }));
    return newDocument;
  } catch (error) {
    console.error('Failed to add document:', error);
    throw error;
  }
}

/**
 * Update an existing document
 */
export async function updateDocument(id: string, updates: Partial<Document>): Promise<Document> {
  try {
    const documents = await getAllDocuments();
    const index = documents.findIndex((doc) => doc.id === id);

    if (index === -1) {
      throw new Error('Document not found');
    }

    const updatedDocument = { ...documents[index], ...updates };
    documents[index] = updatedDocument;

    await AsyncStorage.setItem(VAULT_KEY, JSON.stringify({ documents }));
    return updatedDocument;
  } catch (error) {
    console.error('Failed to update document:', error);
    throw error;
  }
}

/**
 * Delete a document from vault
 */
export async function deleteDocument(id: string): Promise<void> {
  try {
    const documents = await getAllDocuments();
    const document = documents.find((doc) => doc.id === id);

    if (document) {
      // Delete the file
      try {
        await FileSystem.deleteAsync(document.photoUri, { idempotent: true });
      } catch (error) {
        console.warn('Failed to delete document file:', error);
      }
    }

    const filtered = documents.filter((doc) => doc.id !== id);
    await AsyncStorage.setItem(VAULT_KEY, JSON.stringify({ documents: filtered }));
  } catch (error) {
    console.error('Failed to delete document:', error);
    throw error;
  }
}

/**
 * Get documents by type
 */
export async function getDocumentsByType(type: DocumentType): Promise<Document[]> {
  try {
    const documents = await getAllDocuments();
    return documents.filter((doc) => doc.type === type);
  } catch (error) {
    console.error('Failed to get documents by type:', error);
    return [];
  }
}

/**
 * Get documents expiring soon (within specified days)
 */
export async function getExpiringDocuments(daysThreshold: number = 30): Promise<Document[]> {
  try {
    const documents = await getAllDocuments();
    const today = new Date();
    const threshold = new Date();
    threshold.setDate(threshold.getDate() + daysThreshold);

    return documents.filter((doc) => {
      if (!doc.expiryDate) return false;
      const expiryDate = new Date(doc.expiryDate);
      return expiryDate >= today && expiryDate <= threshold;
    });
  } catch (error) {
    console.error('Failed to get expiring documents:', error);
    return [];
  }
}

/**
 * Get expired documents
 */
export async function getExpiredDocuments(): Promise<Document[]> {
  try {
    const documents = await getAllDocuments();
    const today = new Date();

    return documents.filter((doc) => {
      if (!doc.expiryDate) return false;
      const expiryDate = new Date(doc.expiryDate);
      return expiryDate < today;
    });
  } catch (error) {
    console.error('Failed to get expired documents:', error);
    return [];
  }
}

/**
 * Get document expiry status
 */
export function getExpiryStatus(expiryDate?: string): 'valid' | 'expiring_soon' | 'expired' {
  if (!expiryDate) return 'valid';

  const today = new Date();
  const expiry = new Date(expiryDate);
  const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (daysUntilExpiry < 0) return 'expired';
  if (daysUntilExpiry <= 30) return 'expiring_soon';
  return 'valid';
}

/**
 * Get days until expiry
 */
export function getDaysUntilExpiry(expiryDate?: string): number | null {
  if (!expiryDate) return null;

  const today = new Date();
  const expiry = new Date(expiryDate);
  return Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Copy photo to vault directory
 */
export async function copyPhotoToVault(sourceUri: string): Promise<string> {
  try {
    await initializeVault();
    const filename = `${Date.now()}.jpg`;
    const destUri = `${DOCUMENTS_DIR}${filename}`;
    await FileSystem.copyAsync({ from: sourceUri, to: destUri });
    return destUri;
  } catch (error) {
    console.error('Failed to copy photo to vault:', error);
    throw error;
  }
}

/**
 * Get document type label
 */
export function getDocumentTypeLabel(type: DocumentType): string {
  switch (type) {
    case 'passport':
      return 'Passport';
    case 'visa':
      return 'Visa';
    case 'work_permit':
      return 'Work Permit';
    case 'other':
      return 'Other Document';
    default:
      return 'Document';
  }
}

/**
 * Get document type icon
 */
export function getDocumentTypeIcon(type: DocumentType): string {
  switch (type) {
    case 'passport':
      return '📕';
    case 'visa':
      return '📄';
    case 'work_permit':
      return '🏢';
    case 'other':
      return '📎';
    default:
      return '📄';
  }
}
