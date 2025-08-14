import { HttpStatus, Injectable } from '@nestjs/common';
import { ApiError } from 'src/common/configs';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private prisma : PrismaService) {}
    async findAll() {
        const users = await this.prisma.user.findMany();
        return users;
    }

    async deleteUser(id : string) {
        const user=  await this.prisma.user.delete({
            where : {id : id}
        })
        if(!user) throw new ApiError("Xóa người dùng thất bại !" , HttpStatus.OK);
        return user;
    }
}
