import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './../../common/config/base.entity';
import { UserEntity } from './../../users/entities/user.entity';

@Entity('auth_sessions')
export class AuthSessionEntity extends BaseEntity {
  @Column({ type: 'varchar', name: 'refresh_token' })
  refreshToken: string;

  @Column({ type: 'timestamp', name: 'expires_at' })
  expiresAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;
}
