import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateBookingDto, userId: number): Promise<{
        space: {
            id: number;
            name: string;
            capacity: number;
        };
    } & {
        id: number;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    }>;
    findAll(): Promise<({
        space: {
            id: number;
            name: string;
            capacity: number;
        };
    } & {
        id: number;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    })[]>;
}
