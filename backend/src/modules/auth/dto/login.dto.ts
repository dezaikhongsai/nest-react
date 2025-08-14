import { IsEmail, IsNotEmpty, Max, MaxLength, MinLength } from "class-validator";

export class LoginDto {
    @IsNotEmpty({message : "Tài khoản không được để trống !"})
    username : string;

    @MinLength(6, {message : "Mật khẩu phải có ít nhất 6 ký tự !"})
    @MaxLength(20, {message : "Mật khẩu không được vượt quá 20 ký tự !"})
    password : string
}

export class LoginEmailDto {
    @IsNotEmpty({message : "Email đăng nhập không được để trống !"})
    @IsEmail({} , {message : "Định dạng email không hợp lệ !"})
    email : string;

    @IsNotEmpty({message : "Mã OTP không được để trống"})
    @MaxLength(6 , {message : "Mã OTP không hợp lệ"})
    otp : string;
}