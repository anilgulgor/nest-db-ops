import { SelectQueryBuilder, ObjectLiteral } from 'typeorm';
import { QueryDto, PaginationMeta } from '../dto/query.dto';
export type SearchConfig = {
    readonly fields: ReadonlyArray<string>;
};
export declare function applyPagination<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, alias: string, query: QueryDto): {
    qb: SelectQueryBuilder<T>;
    meta: PaginationMeta;
};
export declare function applySorting<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, alias: string, sort?: string): SelectQueryBuilder<T>;
export declare function applySearch<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, alias: string, query: QueryDto, config: SearchConfig): SelectQueryBuilder<T>;
export declare function applyFilters<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, alias: string, filters?: Record<string, string>): SelectQueryBuilder<T>;
export declare function buildAndPaginate<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, alias: string, query: QueryDto): Promise<{
    data: T[];
    meta: PaginationMeta;
}>;
