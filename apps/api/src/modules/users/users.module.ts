import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { RetentionService } from './retention.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService, RetentionService],
  exports: [UsersService],
})
export class UsersModule {}
