
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import type { Community } from './community.interface';

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string): Promise<Community[]> {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Community> {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body() data: Omit<Community, 'id' | 'createdAt'>,
  ): Promise<Community> {
    return this.communitiesService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Omit<Community, 'id' | 'createdAt'>>,
  ): Promise<Community> {
    return this.communitiesService.update(id, data);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return this.communitiesService.remove(id);
  }
}
