export declare class QueryDto {
    page?: number;
    limit?: number;
    sort?: string;
    search?: string;
    filters?: Record<string, string>;
}
export type PaginationMeta = {
    readonly page: number;
    readonly limit: number;
    readonly total: number;
    readonly totalPages: number;
};
