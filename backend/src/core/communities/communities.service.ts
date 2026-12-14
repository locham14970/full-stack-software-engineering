
import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];
  private nextId = 1;

  async findAll(search?: string): Promise<Community[]> {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  async findOne(id: number): Promise<Community> {
    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  async create(
    data: Omit<Community, 'id' | 'createdAt'>,
  ): Promise<Community> {
    const community: Community = {
      id: this.nextId++,
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }

  async update(
    id: number,
    data: Partial<Omit<Community, 'id' | 'createdAt'>>,
  ): Promise<Community> {
    const community = await this.findOne(id);

    Object.assign(community, data);

    return community;
  }

  async remove(id: number): Promise<{ message: string }> {
    const community = await this.findOne(id);

    this.communities = this.communities.filter(
      (item) => item.id !== id,
    );

    return {
      message: `Community "${community.name}" deleted successfully`,
    };
  }
}
