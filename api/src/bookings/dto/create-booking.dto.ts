import { IsInt, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsString()
  date: string;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;
}