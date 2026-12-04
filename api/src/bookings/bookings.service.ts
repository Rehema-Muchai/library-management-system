import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBookingDto, userId: number) {
    // Conflict check: Overlapping times for the same space and date
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: dto.date,
        status: 'CONFIRMED',
        // Overlap logic: Existing start < New end AND Existing end > New start
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
      },
    });

    if (conflict) {
      throw new ConflictException('This space is already booked for that time');
    }

    return this.prisma.booking.create({
      data: {
        ...dto,
        userId,
        status: 'CONFIRMED', // Auto-confirm for this exercise
      },
      include: { space: true },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({ include: { space: true } });
  }
}