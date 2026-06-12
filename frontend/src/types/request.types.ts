export type RequestType =
  | 'บริการ Find Fulltext 4U'
  | 'บริการตรวจการคัดลอกผลงาน (iThenticate)'
  | 'บริการนำส่งหนังสือ (Book Delivery)';

export const REQUEST_TYPES: RequestType[] = [
  'บริการ Find Fulltext 4U',
  'บริการตรวจการคัดลอกผลงาน (iThenticate)',
  'บริการนำส่งหนังสือ (Book Delivery)',
];

export interface Request {
  id: number;
  title: string;
  type: RequestType;
  requester_name: string;
  requester_email: string;
  description: string;
  created_at: string;
  deleted_at: string | null;
}

export interface CreateRequestDto {
  title: string;
  type: RequestType;
  requester_name: string;
  requester_email: string;
  description: string;
}

export interface UpdateRequestDto {
  title?: string;
  type?: RequestType;
  requester_name?: string;
  requester_email?: string;
  description?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}
