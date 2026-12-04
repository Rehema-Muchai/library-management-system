import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
export declare class BorrowRequestsController {
    private readonly service;
    constructor(service: BorrowRequestsService);
    create(dto: CreateBorrowRequestDto, req: any): Promise<{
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
    updateStatus(id: string, dto: UpdateBorrowRequestDto): Promise<{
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
