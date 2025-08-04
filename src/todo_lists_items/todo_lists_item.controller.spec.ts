import { INestApplication } from '@nestjs/common';
import { TodoListsItemController } from './todo_lists_item.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { TodoListItemService } from './todo_lists_item.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TodoListItem } from './todol_list_item.entity';

describe('TodoListItemController', () => {
  let app: INestApplication;
  let todoListItemController: TodoListsItemController;
  let todoListItemRepositoryMock: jest.Mocked<Record<string, jest.Mock>>;

  beforeEach(async () => {
    todoListItemRepositoryMock = {
      find: jest.fn(),
      findOne: jest.fn(),
      findOneBy: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoListsItemController],
      providers: [
        TodoListItemService,
        {
          provide: getRepositoryToken(TodoListItem),
          useValue: todoListItemRepositoryMock,
        },
      ],
    }).compile();

    app = module.createNestApplication();
    await app.init();

    todoListItemController = module.get<TodoListsItemController>(
      TodoListsItemController,
    );
  });

  afterAll(async () => {
    await app.close();
  });

  describe('showAll', () => {
    it('should return all items in list', async () => {
      const mockTodoListsItems = [
        {
          id: 1,
          list_id: 1,
          title: 'Milk',
          description: 'Milk',
          completed: false,
        },
        {
          id: 2,
          list_id: 1,
          title: 'Eggs',
          description: 'Eggs',
          completed: true,
        },
      ];

      todoListItemRepositoryMock.find.mockResolvedValue(mockTodoListsItems);

      const result = await todoListItemController.showAll({ id: 1 });
      expect(result).toEqual(mockTodoListsItems);
    });
  });

  describe('show', () => {
    it('should return a single todo list item by id', async () => {
      const mockTodoListItem = {
        id: 1,
        list_id: 1,
        title: 'Milk',
        description: 'Milk',
        completed: false,
      };
      todoListItemRepositoryMock.findOne.mockResolvedValue(mockTodoListItem);
      const result = await todoListItemController.show({ id: 1, itemId: 1 });
      expect(result).toEqual(mockTodoListItem);
    });
  });

  describe('create', () => {
    it('should create a new todo list item', async () => {
      const createDto = {
        title: 'New Item',
        description: 'a new item',
        completed: false,
      };

      const mockCreatedTodoListItem = {
        id: 1,
        list_id: 1,
        title: 'New Item',
        description: 'a new item',
        completed: false,
      };

      todoListItemRepositoryMock.create.mockReturnValue(
        mockCreatedTodoListItem,
      );
      todoListItemRepositoryMock.save.mockResolvedValue(
        mockCreatedTodoListItem,
      );

      const result = await todoListItemController.create({ id: 1 }, createDto);

      expect(result).toEqual(mockCreatedTodoListItem);
    });
  });

  describe('update', () => {
    it('should update existing todo list item', async () => {
      const updateDto = {
        list_id: 1,
        title: 'Updated Item',
        description: 'an updated item',
        completed: false,
      };

      const existingTodoListItem = {
        id: 1,
        list_id: 1,
        title: 'Old Item',
        description: 'the old item',
        completed: false,
      };

      const updatedTodoListItem = {
        id: 1,
        list_id: 1,
        title: 'Updated Item',
        description: 'an updated item',
        completed: false,
      };

      todoListItemRepositoryMock.findOneBy.mockResolvedValue(
        existingTodoListItem,
      );
      todoListItemRepositoryMock.save.mockResolvedValue(updatedTodoListItem);

      const result = await todoListItemController.update(
        { id: 1, itemId: 1 },
        updateDto,
      );

      expect(result).toEqual(updatedTodoListItem);
    });
  });

  describe('delete', () => {
    it('should delete a todo list item', async () => {
      todoListItemRepositoryMock.delete.mockResolvedValue({ affected: 1 });
      await todoListItemController.delete({ id: 1, itemId: 1 });
      expect(todoListItemRepositoryMock.delete).toHaveBeenCalledWith({
        id: 1,
        list_id: 1,
      });
    });
  });
});
