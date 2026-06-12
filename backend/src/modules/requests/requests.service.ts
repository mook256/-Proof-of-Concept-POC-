import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { Request } from '@prisma/client';

export interface PaginatedRequests {
  data: Request[];
  total: number;
  page: number;
  totalPages: number;
}

@Injectable()
export class RequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(page: number = 1, limit: number = 10): Promise<PaginatedRequests> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.request.findMany({
        where: { deleted_at: null },
        orderBy: { created_at: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.request.count({
        where: { deleted_at: null },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      total,
      page,
      totalPages,
    };
  }

  async findOne(id: number): Promise<Request> {
    const request = await this.prisma.request.findFirst({
      where: {
        id,
        deleted_at: null,
      },
    });

    if (!request) {
      throw new NotFoundException(`Request with ID ${id} not found`);
    }

    return request;
  }

  async create(createRequestDto: CreateRequestDto): Promise<Request> {
    return this.prisma.request.create({
      data: {
        title: createRequestDto.title,
        type: createRequestDto.type,
        requester_name: createRequestDto.requester_name,
        requester_email: createRequestDto.requester_email,
        description: createRequestDto.description,
      },
    });
  }

  async update(id: number, updateRequestDto: UpdateRequestDto): Promise<Request> {
    // Ensure the record exists and is not deleted
    await this.findOne(id);

    return this.prisma.request.update({
      where: { id },
      data: {
        ...(updateRequestDto.title !== undefined && { title: updateRequestDto.title }),
        ...(updateRequestDto.type !== undefined && { type: updateRequestDto.type }),
        ...(updateRequestDto.requester_name !== undefined && {
          requester_name: updateRequestDto.requester_name,
        }),
        ...(updateRequestDto.requester_email !== undefined && {
          requester_email: updateRequestDto.requester_email,
        }),
        ...(updateRequestDto.description !== undefined && {
          description: updateRequestDto.description,
        }),
      },
    });
  }

  async softDelete(id: number): Promise<Request> {
    // Ensure the record exists and is not deleted
    await this.findOne(id);

    return this.prisma.request.update({
      where: { id },
      data: {
        deleted_at: new Date(),
      },
    });
  }
}
