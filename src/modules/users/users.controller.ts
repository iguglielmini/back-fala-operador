import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseFilters,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { AllExceptionsFilter } from '../../common/filters/all-exceptions.filter';
import { NotFoundExceptionFilter } from '../../common/filters/not-found-exception.filter';
import { LoggingInterceptor } from '../../common/interceptors/logging.interceptor';
import { TransformResponseInterceptor } from '../../common/interceptors/transform-response.interceptor';

@ApiTags('Users')
@Controller('users')
@UseFilters(AllExceptionsFilter, NotFoundExceptionFilter)
@UseInterceptors(LoggingInterceptor, TransformResponseInterceptor)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os usuários' })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários',
    type: [User],
    schema: {
      example: [
        {
          id: 'uuid',
          name: 'João',
          surname: 'Silva',
          email: 'joao@email.com',
          instagram: 'joaosilva',
          role: 'FILIADO',
          password: 'hash',
          photoUrl: 'https://site.com/foto.jpg',
          createdAt: '2026-01-12T15:00:00.000Z',
          updatedAt: '2026-01-12T15:00:00.000Z',
        },
      ],
    },
  })
  async findAll(): Promise<Omit<User, 'password'>[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca usuário por ID' })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado',
    type: User,
    schema: {
      example: {
        id: 'uuid',
        name: 'João',
        surname: 'Silva',
        email: 'joao@email.com',
        instagram: 'joaosilva',
        role: 'FILIADO',
        password: 'hash',
        photoUrl: 'https://site.com/foto.jpg',
        createdAt: '2026-01-12T15:00:00.000Z',
        updatedAt: '2026-01-12T15:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(@Param('id') id: string): Promise<User> {
    return this.usersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cria um novo usuário' })
  @ApiBody({
    type: User,
    examples: {
      exemplo: {
        summary: 'Exemplo de criação',
        value: {
          name: 'João',
          surname: 'Silva',
          email: 'joao@email.com',
          instagram: 'joaosilva',
          role: 'FILIADO',
          password: 'senha123',
          photoUrl: 'https://site.com/foto.jpg',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado',
    type: User,
    schema: {
      example: {
        id: 'uuid',
        name: 'João',
        surname: 'Silva',
        email: 'joao@email.com',
        instagram: 'joaosilva',
        role: 'FILIADO',
        password: 'hash',
        photoUrl: 'https://site.com/foto.jpg',
        createdAt: '2026-01-12T15:00:00.000Z',
        updatedAt: '2026-01-12T15:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Email ou Instagram já cadastrado' })
  async create(@Body() data: Partial<User>): Promise<User> {
    return this.usersService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza um usuário' })
  @ApiBody({
    type: User,
    examples: {
      exemplo: {
        summary: 'Exemplo de atualização',
        value: {
          name: 'João',
          surname: 'Silva',
          email: 'joao@email.com',
          instagram: 'joaosilva',
          role: 'ADMIN',
          password: 'novaSenha',
          photoUrl: 'https://site.com/foto-nova.jpg',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado',
    type: User,
    schema: {
      example: {
        id: 'uuid',
        name: 'João',
        surname: 'Silva',
        email: 'joao@email.com',
        instagram: 'joaosilva',
        role: 'ADMIN',
        password: 'hash',
        photoUrl: 'https://site.com/foto-nova.jpg',
        createdAt: '2026-01-12T15:00:00.000Z',
        updatedAt: '2026-01-12T15:10:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<User>,
  ): Promise<User> {
    return this.usersService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove um usuário' })
  @ApiResponse({
    status: 204,
    description: 'Usuário removido',
    schema: { example: null },
  })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.usersService.remove(id);
  }
}
