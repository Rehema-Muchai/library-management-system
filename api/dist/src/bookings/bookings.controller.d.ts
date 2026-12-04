import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    create(dto: CreateBookingDto, req: any): Promise<{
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
