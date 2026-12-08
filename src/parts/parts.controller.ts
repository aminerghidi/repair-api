import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, Roles, RolesGuard } from '../auth/guards';
import { Role } from '../users/user.entity';
import { CreatePartDto, UpdatePartDto } from './part.dto';
import { PartsService } from './parts.service';

@Controller('parts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PartsController {
  constructor(private parts: PartsService) {}

  @Get()
  findAll() {
    return this.parts.findAll();
  }

  @Post() @Roles(Role.ADMIN)
  create(@Body() dto: CreatePartDto) {
    return this.parts.create(dto);
  }

  @Patch(':id') @Roles(Role.ADMIN)
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePartDto) {
    return this.parts.update(id, dto);
  }

  @Delete(':id') @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.parts.remove(id);
  }
}