import {
  IsDefined,
  IsIn,
  IsString,
} from 'class-validator';

import { TEST_SCENARIOS } from './prompts/test-scenarios';

export class AiChatDto {
  @IsDefined()
  @IsString()
  @IsIn(Object.keys(TEST_SCENARIOS))
  scenario!: string;
}


import { MinLength, MaxLength, IsOptional, IsObject } from 'class-validator';

export class AiQuestionDto {
  @IsDefined()
  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  question!: string;

  @IsOptional()
  @IsObject()
  context?: unknown;
}