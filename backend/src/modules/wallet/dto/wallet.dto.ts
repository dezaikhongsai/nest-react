import { IsNotEmpty } from "class-validator";

export class CreateWalletDto {
    @IsNotEmpty({message : 'Tên ví là bắt buộc !'})
    name : string;
    userId : string;
    createdAt? : Date;
    updateAt? : Date;
}