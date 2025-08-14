import { HttpCode, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateWalletDto } from './dto';
import { ApiError } from 'src/common/configs';

@Injectable()
export class WalletService {
    constructor(private prisma : PrismaService) {}

    async createWallet(data : CreateWalletDto) {
        const newWallet = await this.prisma.wallet.create({
            data : data
        })
        if(!newWallet) throw new ApiError("Tạo ví tiền thất bại !" , HttpStatus.BAD_REQUEST);
        return newWallet;
    }

    async updateWallet(walletDto : any , currentUserId : string) {
        const validWallet = await this.prisma.wallet.findUnique({where : {id : currentUserId}});
        if(!validWallet) throw new ApiError("Bạn không có quyền truy cập tới ví này !" , HttpStatus.FORBIDDEN);
        const updatedWallet = await this.prisma.wallet.update({
            where : {id : walletDto.id },
            data : walletDto,
        })

        if(!updatedWallet) throw new ApiError("Lỗi khi cập nhật thông tin ví !" , HttpStatus.BAD_REQUEST);
        return updatedWallet;
    }
}
