import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, EntityTarget, Repository } from 'typeorm';
import { BaseRepository } from '../../repositories/base.repository';

/**
 * Base repository implementation using TypeORM
 * 
 * Extend this class to create TypeORM-specific repository implementations
 */
export abstract class BaseTypeOrmRepository<T> extends BaseRepository<T> {
  protected repository: Repository<T>;

  constructor(
    protected readonly entityTarget: EntityTarget<T>,
    @InjectEntityManager()
    protected readonly entityManager: EntityManager,
  ) {
    super();
    this.repository = this.entityManager.getRepository(entityTarget);
  }

  /**
   * Allows switching EntityManager (useful for transactions)
   */
  protected setEntityManager(entityManager: EntityManager): void {
    this.repository = entityManager.getRepository(this.entityTarget);
  }

  async findById(id: string): Promise<T | null> {
    return this.repository.findOne({
      where: { id } as any,
    });
  }

  async findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async create(entity: Partial<T>): Promise<T> {
    const newEntity = this.repository.create(entity as any);
    return this.repository.save(newEntity);
  }

  async update(id: string, entity: Partial<T>): Promise<T> {
    await this.repository.update(id, entity as any);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Entity with id ${id} not found`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
