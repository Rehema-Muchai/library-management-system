import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBorrowRequestDto, userId: number) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        bookTitle: dto.bookTitle,
        bookAuthor: dto.bookAuthor,
        status: BorrowStatus.REQUESTED,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany();
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Borrow request not found');

    let updateData: any = { status: dto.status };

    // If marking as RETURNED, calculate the fine
    if (dto.status === BorrowStatus.RETURNED) {
      if (!request.dueDate) throw new BadRequestException('No due date set for this request');
      
      const fine = calculateFine(new Date(request.dueDate), new Date());
      updateData.fineAmount = fine;
      updateData.returnDate = new Date();
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: updateData,
    });
  }
}