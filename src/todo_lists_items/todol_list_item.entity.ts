import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class TodoListItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  list_id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  completed: boolean;
}
