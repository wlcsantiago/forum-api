import { Body, Controller, Param, Post, Get, NotFoundException, Put, Delete } from '@nestjs/common';
import { Prisma, User as UserModel} from '@prisma/client';
import { UserService } from './user.service';


@Controller('user')
export class UserController {
    constructor(private userService: UserService){}

    @Post()
    async signupUser(
        @Body() userData: Prisma.UserCreateInput,
    ): Promise<UserModel> {
        return this.userService.createUser(userData);
    }

    @Get(':id')
    async getUser(@Param('id') id: string): Promise<UserModel> {
        const user =  await this.userService.user({ id: Number(id)});

        if (!user) {
            throw new NotFoundException(`Usuário com o ID '${id}' não encontrado.`);
        }

        return user
    }

    @Put()
    async updateUser(
        @Body() userData: Prisma.UserUpdateInput,
        @Param('id') id: string,
    ): Promise<UserModel>{
        return await this.userService.updateUser({
            where: {id: Number(id)},
            data: userData,
        });
    }

    @Delete(':id')
    async deleteUser(@Param('id') id: string): Promise<UserModel>{
        return await this.userService.deleteUser({id: Number(id)});
    }
    
}
