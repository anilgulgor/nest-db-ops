"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyPagination = applyPagination;
exports.applySorting = applySorting;
exports.applySearch = applySearch;
exports.applyFilters = applyFilters;
exports.buildAndPaginate = buildAndPaginate;
function applyPagination(qb, alias, query) {
    const page = query.page ?? 1;
    const limit = Math.min(query.limit ?? 20, 100);
    const offset = (page - 1) * limit;
    qb.skip(offset).take(limit);
    return {
        qb,
        meta: { page, limit, total: 0, totalPages: 0 },
    };
}
function applySorting(qb, alias, sort) {
    if (!sort)
        return qb.orderBy(`${alias}.createdAt`, 'DESC');
    const fields = sort
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    fields.forEach((f, i) => {
        const direction = f.startsWith('-') ? 'DESC' : 'ASC';
        const field = f.replace(/^-/, '');
        if (i === 0)
            qb.orderBy(`${alias}.${field}`, direction);
        else
            qb.addOrderBy(`${alias}.${field}`, direction);
    });
    return qb;
}
function applySearch(qb, alias, query, config) {
    const term = (query.search ?? '').trim();
    if (!term)
        return qb;
    const like = `%${term}%`;
    const clauses = config.fields.map((f, idx) => `${alias}.${f} ILIKE :like${idx}`);
    clauses.forEach((c, idx) => qb.orWhere(c, { [`like${idx}`]: like }));
    return qb;
}
function applyFilters(qb, alias, filters = {}) {
    Object.entries(filters).forEach(([key, raw]) => {
        if (raw.startsWith('in:(')) {
            const values = raw.slice(3).replace(/[()]/g, '').split(',');
            qb.andWhere(`${alias}.${key} IN (:...${key})`, { [key]: values });
            return;
        }
        if (raw.startsWith('between:(')) {
            const [min, max] = raw.slice(8).replace(/[()]/g, '').split(',');
            qb.andWhere(`${alias}.${key} BETWEEN :min_${key} AND :max_${key}`, {
                [`min_${key}`]: min,
                [`max_${key}`]: max,
            });
            return;
        }
        if (raw.startsWith('has:any:(')) {
            const values = raw.slice(9).replace(/[()]/g, '').split(',');
            qb.andWhere(`${alias}.${key} && :${key}`, { [key]: values });
            return;
        }
        if (raw.startsWith('has:all:(')) {
            const values = raw.slice(9).replace(/[()]/g, '').split(',');
            qb.andWhere(`${alias}.${key} @> :${key}`, { [key]: values });
            return;
        }
        if (raw === 'true' || raw === 'false') {
            qb.andWhere(`${alias}.${key} = :${key}`, { [key]: raw === 'true' });
            return;
        }
        qb.andWhere(`${alias}.${key} = :${key}`, { [key]: raw });
    });
    return qb;
}
async function buildAndPaginate(qb, alias, query) {
    const { meta } = applyPagination(qb, alias, query);
    const [data, total] = await qb.getManyAndCount();
    const totalPages = Math.ceil(total / meta.limit);
    return { data, meta: { ...meta, total, totalPages } };
}
//# sourceMappingURL=query-builder.js.map