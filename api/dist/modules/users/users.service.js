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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const query_builder_1 = require("../../common/utils/query-builder");
const argon2 = require("argon2");
let UsersService = class UsersService {
    usersRepo;
    constructor(usersRepo) {
        this.usersRepo = usersRepo;
    }
    async createUser(input) {
        const exists = await this.usersRepo.exist({
            where: { email: input.email },
        });
        if (exists)
            throw new common_1.ConflictException('Email already registered');
        const passwordHash = await argon2.hash(input.password);
        const user = this.usersRepo.create({
            email: input.email,
            passwordHash,
            isActive: input.isActive ?? true,
            roles: [user_entity_1.UserRole.USER],
        });
        return await this.usersRepo.save(user);
    }
    async findUsers(query) {
        const qb = this.usersRepo.createQueryBuilder('u');
        (0, query_builder_1.applySorting)(qb, 'u', query.sort);
        (0, query_builder_1.applySearch)(qb, 'u', query, { fields: ['email'] });
        (0, query_builder_1.applyFilters)(qb, 'u', query.filters);
        return await (0, query_builder_1.buildAndPaginate)(qb, 'u', query);
    }
    async findById(id) {
        const user = await this.usersRepo.findOne({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user;
    }
    async updateUser(id, input) {
        const user = await this.findById(id);
        if (input.password) {
            user.passwordHash = await argon2.hash(input.password);
        }
        if (typeof input.isActive === 'boolean') {
            user.isActive = input.isActive;
        }
        return await this.usersRepo.save(user);
    }
    async softDelete(id) {
        await this.findById(id);
        await this.usersRepo.softDelete({ id });
    }
    async restore(id) {
        await this.usersRepo.restore({ id });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map