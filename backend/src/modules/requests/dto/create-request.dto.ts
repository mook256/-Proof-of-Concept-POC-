import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export enum RequestType {
  FIND_FULLTEXT = 'บริการ Find Fulltext 4U',
  ITHENTICATE = 'บริการตรวจการคัดลอกผลงาน (iThenticate)',
  BOOK_DELIVERY = 'บริการนำส่งหนังสือ (Book Delivery)',
}

export class CreateRequestDto {
  @ApiProperty({
    example: 'ขอใช้บริการ Find Fulltext บทความวิจัย',
    description: 'Title of the request',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(255)
  title!: string;

  @ApiProperty({
    enum: RequestType,
    example: RequestType.FIND_FULLTEXT,
    description: 'Type of library service requested',
  })
  @IsEnum(RequestType)
  @IsNotEmpty()
  type!: RequestType;

  @ApiProperty({
    example: 'สมชาย ใจดี',
    description: 'Full name of the requester',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(255)
  requester_name!: string;

  @ApiProperty({
    example: 'somchai@psu.ac.th',
    description: 'Email address of the requester',
    maxLength: 255,
  })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  requester_email!: string;

  @ApiProperty({
    example: 'ต้องการบทความเรื่อง Machine Learning สำหรับงานวิจัย',
    description: 'Detailed description of the request',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  description!: string;
}
