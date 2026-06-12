import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { RequestType } from './create-request.dto';

export class UpdateRequestDto {
  @ApiPropertyOptional({
    example: 'ขอใช้บริการ Find Fulltext บทความวิจัย (แก้ไข)',
    description: 'Title of the request',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title?: string;

  @ApiPropertyOptional({
    enum: RequestType,
    example: RequestType.ITHENTICATE,
    description: 'Type of library service requested',
  })
  @IsOptional()
  @IsEnum(RequestType)
  type?: RequestType;

  @ApiPropertyOptional({
    example: 'สมชาย ใจดี',
    description: 'Full name of the requester',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  requester_name?: string;

  @ApiPropertyOptional({
    example: 'somchai@psu.ac.th',
    description: 'Email address of the requester',
    maxLength: 255,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  requester_email?: string;

  @ApiPropertyOptional({
    example: 'ต้องการบทความเรื่อง Machine Learning สำหรับงานวิจัย (อัปเดต)',
    description: 'Detailed description of the request',
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  description?: string;
}
