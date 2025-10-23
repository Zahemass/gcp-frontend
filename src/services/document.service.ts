import { api } from './api.service';
import { DocumentMeta } from '../types/document.types';
import { log } from 'console';

console.info('📄 Using LIVE Document Service');

/**
 * Fetch all documents for a given case
 * Backend route: GET /api/v1/documents/case/:caseId
 */
export const listDocuments = async (caseId?: string): Promise<DocumentMeta[]> => {
  try {
    if (!caseId) {
      console.warn('⚠️ No caseId provided to listDocuments');
      return [];
    }

    // ✅ Fetch from backend
    const response = await api.get(`/documents/case/${caseId}`);
    console.log(caseId);
    
    console.log('📥 Raw response:', response.data);

    // ✅ Handle both array or single object responses
    const raw = response.data?.data;
    if (!raw) return [];

    const docsArray = Array.isArray(raw) ? raw : [raw]; // normalize

    // ✅ Map backend (snake_case) fields → frontend (camelCase)
    const mapped: DocumentMeta[] = docsArray.map((d: any) => ({
      id: d.id,
      caseId: d.case_id,
      name: d.original_filename || d.filename || 'Untitled Document',
      type: (d.document_type || d.file_type || 'other') as DocumentMeta['type'],
      uploadedAt: d.uploaded_at || new Date().toISOString(),
      sizeKB: d.file_size ? Math.round(d.file_size / 1024) : 0,
      author: d.uploaded_by || 'Unknown',
      url: d.storage_path || null,
      snippet: '',
    }));

    console.log('✅ Parsed documents:', mapped);
    return mapped;
  } catch (error: any) {
    console.error('❌ Failed to fetch documents:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to load documents');
  }
};

/**
 * Upload a document to backend
 * Backend route: POST /api/v1/documents/upload
 */
export const uploadDocument = async (file: File, caseId: string): Promise<DocumentMeta> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('case_id', caseId);

    const response = await api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    console.log('📤 Upload response:', response.data);
    const d = response.data?.data;

    return {
      id: d.id,
      caseId: d.case_id,
      name: d.original_filename || d.filename || file.name,
      type: (d.document_type || d.file_type || 'other') as DocumentMeta['type'],
      uploadedAt: d.uploaded_at || new Date().toISOString(),
      sizeKB: d.file_size ? Math.round(d.file_size / 1024) : Math.round(file.size / 1024),
      author: d.uploaded_by || 'You',
      url: d.storage_path || null,
      snippet: '',
    };
  } catch (error: any) {
    console.error('❌ Upload failed:', error.response?.data || error.message);
    const msg =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Document upload failed';
    throw new Error(msg);
  }
};

/**
 * Get signed URL for document download
 * Backend route: GET /api/v1/documents/:id/download
 */
export const getDocumentUrl = async (id: string): Promise<string> => {
  
  try {
    const response = await api.get(`/documents/${id}/download`);
    return response.data?.data?.url || response.data?.url || '';
  } catch (error: any) {
    console.error('❌ Failed to fetch document URL:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to get document URL');
  }
};

/**
 * Delete document
 * Backend route: DELETE /api/v1/documents/:id
 */
export const deleteDocument = async (id: string): Promise<void> => {
  try {
    await api.delete(`/documents/${id}`);
  } catch (error: any) {
    console.error('❌ Failed to delete document:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to delete document');
  }
};
