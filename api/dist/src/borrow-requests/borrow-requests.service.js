"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const fine_calculator_1 = require("./fine-calculator");
let BorrowRequestsService = class BorrowRequestsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, userId) {
        return this.prisma.borrowRequest.create({
            data: {
                userId,
                bookId: dto.bookId,
                bookTitle: dto.bookTitle,
                bookAuthor: dto.bookAuthor,
                status: client_1.BorrowStatus.REQUESTED,
            },
        });
    }
    async findAll() {
        return this.prisma.borrowRequest.findMany();
    }
    async updateStatus(id, dto) {
        const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
        if (!request)
            throw new common_1.NotFoundException('Borrow request not found');
        let updateData = { status: dto.status };
        if (dto.status === client_1.BorrowStatus.RETURNED) {
            if (!request.dueDate)
                throw new common_1.BadRequestException('No due date set for this request');
            const fine = (0, fine_calculator_1.calculateFine)(new Date(request.dueDate), new Date());
            updateData.fineAmount = fine;
            updateData.returnDate = new Date();
        }
        return this.prisma.borrowRequest.update({
            where: { id },
            data: updateData,
        });
    }
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map