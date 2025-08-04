import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateTodoListItemDTO } from './dtos/create-todo_list_item';
import { UpdateTodoListItemDTO } from './dtos/update-todo_list_item';
import { TodoListItem } from '../interfaces/todo_list_item.interface';
import { TodoListItemService } from './todo_lists_item.service';

@Controller('api/todolists/:id/items')
export class TodoListsItemController {
  constructor(private todoListsItemService: TodoListItemService) {}

  @Get()
  showAll(@Param() param: { id: number }): Promise<TodoListItem[] | null> {
    return this.todoListsItemService.getAllItems(param.id);
  }

  @Get('/:itemId')
  show(
    @Param() param: { id: number; itemId: number },
  ): Promise<TodoListItem | null> {
    return this.todoListsItemService.get(param.id, param.itemId);
  }

  @Post()
  create(
    @Param() param: { id: number },
    @Body() dto: CreateTodoListItemDTO,
  ): Promise<TodoListItem> {
    return this.todoListsItemService.create(param.id, dto);
  }

  @Put('/:itemId')
  update(
    @Param() param: { id: number; itemId: number },
    @Body() dto: UpdateTodoListItemDTO,
  ): Promise<TodoListItem> {
    return this.todoListsItemService.update(Number(param.itemId), dto);
  }

  @Delete('/:itemId')
  delete(@Param() param: { id: number; itemId: number }): Promise<void> {
    return this.todoListsItemService.delete(param.itemId, param.id);
  }
}
