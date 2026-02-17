import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Device {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, (user) => user.devices)
    user: User;

    @Column()
    ip: string;

    @Column()
    userAgent: string;

    @Column({ type: 'timestamptz', nullable: true })
    lastLogin: Date;
}
