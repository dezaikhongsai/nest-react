import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { CurrentUser, Roles } from 'src/common/decorators/auth.decorator';
import { ROLES } from 'src/common/constants';
import { CreateWalletDto } from './dto';
import { ApiResponse } from 'src/common/configs';

@Controller('wallet')
export class WalletController {
    constructor (private walletService : WalletService){}

    @Post("create")
    @Roles(ROLES.USER)
    async createWalletController(@Body() dto : CreateWalletDto , @CurrentUser() user) {
        const {userId , ...walletData} = dto;
        const uId = user.id;
        const newWalletData : CreateWalletDto = {
            name : walletData.name,
            userId :  uId,
        }
        const newWallet = await this.walletService.createWallet(newWalletData);
        return {
            status : 'success',
            message : 'Tạo ví thành công !',
            data : newWallet
        } as ApiResponse<typeof newWallet>
    }

    async updateWalletController(@Body() dto : any , @CurrentUser() user) {
        const updatedWallet = await this.walletService.updateWallet(dto , user.id);
        return {
            status : 'success',
            message : 'Cập nhật ví tiền thành công',
            data : updatedWallet
        } as ApiResponse<typeof updatedWallet>
    }
}
