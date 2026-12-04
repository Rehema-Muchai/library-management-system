import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module'; // ADD THIS
import { BookingsModule } from './bookings/bookings.module'; // ADD THIS

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 10 }]),
    PrismaModule,
    AuthModule,
    BooksModule,
    GenresModule,
    BorrowRequestsModule, // ADD THIS
    BookingsModule,       // ADD THIS
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}