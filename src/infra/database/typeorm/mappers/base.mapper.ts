/**
 * Base mapper interface for converting between domain entities and TypeORM entities
 */
export interface IMapper<DomainEntity, TypeOrmEntity> {
  toDomain(raw: TypeOrmEntity): DomainEntity;
  toPersistence(domain: DomainEntity): Partial<TypeOrmEntity>;
}
