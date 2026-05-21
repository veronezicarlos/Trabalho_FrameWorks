import { HttpException, Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto) {
    const author = await this.prisma.user.findUnique({
      where: { id: createPostDto.authorId },
    });
    if (!author) {
      throw new HttpException('Autor não encontrado', 404);
    }
    return this.prisma.post.create({
      data: createPostDto,
    });
  }

  findAll(filters: { authorId?: number; published?: boolean; title?: string }) {
    return this.prisma.post.findMany({
      where: {
        ...(filters.authorId !== undefined && { authorId: filters.authorId }),
        ...(filters.published !== undefined && { published: filters.published }),
        ...(filters.title && { title: { contains: filters.title } }),
      },
    });
  }

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },
    });
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
    return this.prisma.post.update({
      where: { id },
      data: updatePostDto,
    });
  }

  async remove(id: number) {
    return this.prisma.post.delete({
      where: { id },
    });
  }
}
