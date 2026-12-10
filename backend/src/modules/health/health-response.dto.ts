import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({
    enum: ['ok'],
    example: 'ok',
  })
  status!: 'ok';

  @ApiProperty({
    example: 'ecorose-backend',
  })
  service!: string;

  @ApiProperty({
    example: '0.1.0',
  })
  version!: string;

  @ApiProperty({
    format: 'date-time',
  })
  timestamp!: string;
}