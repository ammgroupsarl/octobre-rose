import { ApiProperty } from '@nestjs/swagger';

export class ApiErrorDto {
  @ApiProperty({ example: false })
  success!: boolean;

  @ApiProperty({ example: 404 })
  statusCode!: number;

  @ApiProperty({ example: 'NOT_FOUND' })
  code!: string;

  @ApiProperty({ example: 'Resource not found.' })
  message!: string;

  @ApiProperty({
    format: 'uuid',
    example: 'f394692c-3ae7-42ce-8eb0-d58d07c596be',
  })
  requestId!: string;

  @ApiProperty({
    format: 'date-time',
    example: '2026-12-09T13:30:00.000Z',
  })
  timestamp!: string;
}