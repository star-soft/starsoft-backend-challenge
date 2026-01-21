import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { BaseRepository } from '../repositories/base.repository';

/**
 * Type for transactional EntityManager
 */
export type TxTypeOrm = EntityManager;

/**
 * Factory for creating transactional repository instances
 */
class TransactionalRepositoryFactory {
  static create<T extends BaseRepository<any>>(
    originalRepository: T,
    transactionManager: TxTypeOrm,
  ): T {
    const repositoryClass = (originalRepository as any).constructor;
    // Create new instance with transaction manager
    // Assumes repository constructor accepts EntityManager as first parameter
    return new repositoryClass(transactionManager) as T;
  }
}

/**
 * Unit of Work pattern implementation for TypeORM
 * 
 * Manages transactions and provides transactional repository instances.
 * 
 * Usage:
 * ```typescript
 * await unitOfWork.executeTransaction(async (repositories) => {
 *   const exampleRepo = repositories.example as ExampleRepository;
 *   // All operations here are transactional
 * });
 * ```
 */
@Injectable()
export class UnitOfWork {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    // Inject all repositories here as you create them
    // Example:
    // private readonly exampleRepository: ExampleRepository,
  ) {}

  /**
   * Get all repositories (non-transactional)
   * 
   * Add your repositories here as you create them
   */
  private get repositories(): Record<string, BaseRepository<any>> {
    return {
      // example: this.exampleRepository,
    };
  }

  /**
   * Execute a transaction with transactional repositories
   * 
   * All operations within the transaction function are atomic.
   * If any operation fails, everything is rolled back.
   * 
   * @param transaction Function that receives transactional repositories
   * @param timeout Optional timeout in milliseconds (default: 10000)
   * @returns Result of the transaction
   */
  async executeTransaction<T>(
    transaction: (repositories: Record<string, BaseRepository<any>>) => Promise<T>,
    timeout: number = 10000,
  ): Promise<T> {
    return this.entityManager.transaction(
      async (transactionManager) => {
        // Create transactional versions of all repositories
        const transactionalRepositories: Record<string, BaseRepository<any>> = {};
        
        for (const [key, repository] of Object.entries(this.repositories)) {
          transactionalRepositories[key] = TransactionalRepositoryFactory.create(
            repository,
            transactionManager,
          );
        }

        return await transaction(transactionalRepositories);
      },
      { timeout },
    );
  }

  /**
   * Execute operation without transaction (uses regular repositories)
   * 
   * Use this for read operations or when you don't need transaction guarantees.
   * 
   * @param operation Function that receives repositories
   * @returns Result of the operation
   */
  async execute<T>(
    operation: (repositories: Record<string, BaseRepository<any>>) => Promise<T>,
  ): Promise<T> {
    return await operation(this.repositories);
  }
}
