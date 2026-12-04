import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
export declare class BorrowRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateBorrowRequestDto, userId: number): Promise<{
        id: number;
        bookId: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: number;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
    }>;
    findAll(): Promise<{
        id: number;
        bookId: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: number;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
    }[]>;
    updateStatus(id: number, dto: UpdateBorrowRequestDto): Promise<{
        id: number;
        bookId: number;
        bookTitle: string;
        bookAuthor: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: number;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        fineAmount: number;
    }>;
}
