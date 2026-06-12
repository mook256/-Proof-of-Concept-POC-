import api from './api';
import {
  Request,
  CreateRequestDto,
  UpdateRequestDto,
  PaginatedResponse,
} from '../types/request.types';

export interface GetRequestsParams {
  page?: number;
  limit?: number;
}

export async function getRequests(
  params: GetRequestsParams = {},
): Promise<PaginatedResponse<Request>> {
  const { page = 1, limit = 10 } = params;
  const response = await api.get<PaginatedResponse<Request>>('/requests', {
    params: { page, limit },
  });
  return response.data;
}

export async function getRequest(id: number): Promise<Request> {
  const response = await api.get<Request>(`/requests/${id}`);
  return response.data;
}

export async function createRequest(dto: CreateRequestDto): Promise<Request> {
  const response = await api.post<Request>('/requests', dto);
  return response.data;
}

export async function updateRequest(
  id: number,
  dto: UpdateRequestDto,
): Promise<Request> {
  const response = await api.put<Request>(`/requests/${id}`, dto);
  return response.data;
}

export async function deleteRequest(id: number): Promise<Request> {
  const response = await api.delete<Request>(`/requests/${id}`);
  return response.data;
}
