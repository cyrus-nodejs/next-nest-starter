import { buildWhere } from './filter.util';
import { FilterQueryDto } from './filter-query.dto';
describe('buildWhere', () => {
  it('builds date, search, enum and relation filters from allow-listed fields', () => {
    const query = Object.assign(new FilterQueryDto(), { from: '2026-01-01T00:00:00.000Z', to: '2026-01-31T23:59:59.000Z', search: 'Ada', status: 'ACTIVE', relationId: 'org_1' });
    expect(buildWhere(query, { searchFields: ['name', 'email'], enumField: 'status', enumValues: ['ACTIVE'], relationField: 'organizationId' })).toEqual({ createdAt: { gte: new Date(query.from!), lte: new Date(query.to!) }, OR: [{ name: { contains: 'Ada', mode: 'insensitive' } }, { email: { contains: 'Ada', mode: 'insensitive' } }], status: 'ACTIVE', organizationId: 'org_1' });
  });
  it('ignores unapproved enum values and relations when no relation is configured', () => {
    const query = Object.assign(new FilterQueryDto(), { status: 'DROP TABLE', relationId: 'x' });
    expect(buildWhere(query, { enumField: 'status', enumValues: ['ACTIVE'] })).toEqual({});
  });
});
