/**
 * Experience Stays — Standardized API Response Envelopes
 * Compliant with docs/API_Specification.md
 */

export interface ApiResponseMeta {
  timestamp: string;
  correlationId?: string;
  [key: string]: unknown;
}

export interface PaginationMeta extends ApiResponseMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T = unknown> {
  success: true;
  statusCode: number;
  message: string;
  data: T;
  meta: ApiResponseMeta;
}

export interface ApiPaginatedResponse<T = unknown> {
  success: true;
  statusCode: number;
  message: string;
  data: T[];
  meta: PaginationMeta;
}

export interface ApiErrorDetail {
  field?: string;
  issue: string;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: string;
  error: {
    code: string;
    details?: ApiErrorDetail[];
  };
  meta: ApiResponseMeta;
}
