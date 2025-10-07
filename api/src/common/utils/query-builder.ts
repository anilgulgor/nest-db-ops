import { SelectQueryBuilder, ObjectLiteral } from 'typeorm';
import { QueryDto, PaginationMeta } from '../dto/query.dto';

export type SearchConfig = {
  readonly fields: ReadonlyArray<string>;
};

export function applyPagination<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  alias: string,
  query: QueryDto,
): { qb: SelectQueryBuilder<T>; meta: PaginationMeta } {
  const page = query.page ?? 1;
  const limit = Math.min(query.limit ?? 20, 100);
  const offset = (page - 1) * limit;
  qb.skip(offset).take(limit);
  return {
    qb,
    meta: { page, limit, total: 0, totalPages: 0 },
  };
}

export function applySorting<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  alias: string,
  sort?: string,
): SelectQueryBuilder<T> {
  if (!sort) return qb.orderBy(`${alias}.createdAt`, 'DESC');
  const fields = sort
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  fields.forEach((f, i) => {
    const direction = f.startsWith('-') ? 'DESC' : 'ASC';
    const field = f.replace(/^-/, '');
    if (i === 0) qb.orderBy(`${alias}.${field}`, direction as 'ASC' | 'DESC');
    else qb.addOrderBy(`${alias}.${field}`, direction as 'ASC' | 'DESC');
  });
  return qb;
}

export function applySearch<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  alias: string,
  query: QueryDto,
  config: SearchConfig,
): SelectQueryBuilder<T> {
  const term = (query.search ?? '').trim();
  if (!term) return qb;
  const like = `%${term}%`;
  const clauses = config.fields.map(
    (f, idx) => `${alias}.${f} ILIKE :like${idx}`,
  );
  clauses.forEach((c, idx) => qb.orWhere(c, { [`like${idx}`]: like }));
  return qb;
}

export function applyFilters<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  alias: string,
  filters: Record<string, string> = {},
): SelectQueryBuilder<T> {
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

export async function buildAndPaginate<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  alias: string,
  query: QueryDto,
): Promise<{ data: T[]; meta: PaginationMeta }> {
  const { meta } = applyPagination(qb, alias, query);
  const [data, total] = await qb.getManyAndCount();
  const totalPages = Math.ceil(total / meta.limit);
  return { data, meta: { ...meta, total, totalPages } };
}