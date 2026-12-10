import { ApiProperty } from '@nestjs/swagger';

export class AiStatusDto {
  @ApiProperty({
    example: 'ecorose-ai',
  })
  service!: string;

  @ApiProperty({
    example: '0.1.0',
  })
  version!: string;

  @ApiProperty({
    enum: ['disabled'],
    example: 'disabled',
  })
  status!: 'disabled';

  @ApiProperty({
    type: String,
    nullable: true,
    example: null,
  })
  provider!: string | null;

  @ApiProperty({ example: false })
  rag!: boolean;

  @ApiProperty({ example: false })
  medicalValidation!: boolean;

  @ApiProperty({ example: false })
  acceptsPatientData!: boolean;
}