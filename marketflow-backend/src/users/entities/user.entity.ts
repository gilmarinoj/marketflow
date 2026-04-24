import { Exclude } from 'class-transformer';
import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from './../../common/config/base.entity';
import { UserGender } from './../../common/enums/user-gender.enum';
import { UserRole } from './../../common/enums/user-role.enum';

@Entity('user')
@Index(['isActive'])
@Index(['role'])
@Index(['isActive', 'role'])
export class UserEntity extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'enum', enum: UserGender })
  gender: UserGender;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar' })
  @Exclude()
  password: string;

  @Column({ type: 'varchar', nullable: true })
  photo?: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;
}
