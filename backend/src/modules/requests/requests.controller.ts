import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { RequestsService, PaginatedRequests } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { QueryRequestDto } from './dto/query-request.dto';
import { Request } from '@prisma/client';

@ApiTags('requests')
@Controller('api/requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all requests (paginated)' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Records per page', example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Returns paginated list of active requests',
  })
  findAll(@Query() query: QueryRequestDto): Promise<PaginatedRequests> {
    return this.requestsService.findAll(query.page, query.limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single request by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Request ID', example: 1 })
  @ApiResponse({ status: 200, description: 'Returns the request' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Request> {
    return this.requestsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new request' })
  @ApiResponse({ status: 201, description: 'Request created successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  create(@Body() createRequestDto: CreateRequestDto): Promise<Request> {
    return this.requestsService.create(createRequestDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an existing request' })
  @ApiParam({ name: 'id', type: Number, description: 'Request ID', example: 1 })
  @ApiResponse({ status: 200, description: 'Request updated successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRequestDto: UpdateRequestDto,
  ): Promise<Request> {
    return this.requestsService.update(id, updateRequestDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a request (sets deleted_at timestamp)' })
  @ApiParam({ name: 'id', type: Number, description: 'Request ID', example: 1 })
  @ApiResponse({ status: 200, description: 'Request soft deleted successfully' })
  @ApiResponse({ status: 404, description: 'Request not found' })
  softDelete(@Param('id', ParseIntPipe) id: number): Promise<Request> {
    return this.requestsService.softDelete(id);
  }
}
