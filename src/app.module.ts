import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { DatabaseModule } from './database/database.module';
import { PrismaService } from './database/prisma.service';


@Module({
  imports: [AuthModule, UserModule, DatabaseModule],
  providers: [PrismaService],
})
export class AppModule {}
