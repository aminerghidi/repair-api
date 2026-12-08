import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, Roles, RolesGuard } from '../auth/guards';
import { Role } from '../users/user.entity';
import { CreateInterventionDto } from './intervention.dto';
import { InterventionsService } from './interventions.service';

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InterventionsController {
  constructor(private interventions: InterventionsService) {}

  @Post() @Roles(Role.TECH)
  create(@Body() dto: CreateInterventionDto, @Req() req: any) {
    return this.interventions.create(dto, req.user.sub); // auteur = utilisateur du token
  }
}