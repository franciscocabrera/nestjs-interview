import { Module } from '@nestjs/common';
import { TodoListsItemController } from './todo_lists_item.controller';
import { TodoListItemService } from './todo_lists_item.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoListItem } from './todol_list_item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TodoListItem])],
  controllers: [TodoListsItemController],
  providers: [TodoListItemService],
  exports: [TodoListItemService],
})
export class TodoListsItemModule {}
