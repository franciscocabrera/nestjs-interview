import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoListItemDTO } from './dtos/create-todo_list_item';
import { TodoListItem } from './todol_list_item.entity';
import { UpdateTodoListItemDTO } from './dtos/update-todo_list_item';

@Injectable()
export class TodoListItemService {
  constructor(
    @InjectRepository(TodoListItem)
    private readonly todoListItemRepository: Repository<TodoListItem>,
  ) {}

  getAllItems(list_id: number): Promise<TodoListItem[] | null> {
    return this.todoListItemRepository.find({
      where: {
        list_id: list_id,
      },
    });
  }

  get(list_id: number, id: number): Promise<TodoListItem | null> {
    return this.todoListItemRepository.findOne({
      where: {
        id: id,
        list_id: list_id,
      },
    });
  }

  create(list_id: number, dto: CreateTodoListItemDTO): Promise<TodoListItem> {
    const todoListItem = this.todoListItemRepository.create({
      list_id,
      ...dto,
    });
    return this.todoListItemRepository.save(todoListItem);
  }

  update(id: number, dto: UpdateTodoListItemDTO): Promise<TodoListItem> {
    return this.todoListItemRepository.save({ id, ...dto } as TodoListItem);
  }

  async delete(id: number, list_id: number): Promise<void> {
    await this.todoListItemRepository.delete({ id: id, list_id: list_id });
  }
}
