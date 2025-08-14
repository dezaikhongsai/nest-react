# Backend Quản lý tài chính cá nhân tích hợp AI

- Tổng quan hệ thống

* Mỗi user có thể chia nguồn tiên của mình thành nhiều khoản (wallet)
* Với mỗi ví người dùng có thể đặt tên tùy theo mục đính sử dụng
* Câu hình một số kiểu ví (hũ) mặc định như hũ bảo hiểm tài chính cá nhân, chi tiêu vợ chồng
* Tích hợp chatbot AI cá nhân hóa cho mỗi user
* Thống kê và báo cáo tài chính
* Admin dashboard () ==> mở rộng thêm các chức năng như (quản lý người dùng + lịch sử giao dịch ) + quản lý mailserver (thông báo)

## Các công nghệ sử dụng

- Nestjs
- Postgress + Redis
- Prisma
- Docker
- Ollama / Model Ai thông qua api key (dự kiến)

## Phạm vi

- Xây dựng backend tích hợp cho web (admin dashboard) + mobile (user)

### Xây dựng chức năng đăng nhập, đăng ký người dùng + phân quyền

1. Đăng ký

- Cơ chế xác thực thông qua gửi mã otp qua email

2. Đăng nhập

- Cơ chế authentication, accessToken + refreshToken
- Cơ chế đăng nhập thông qua gmail + xác thực OTP

3. Phân quyền (Role base access controll -- RBAC)

- Tạo decorator cho role (phân quyền)
- Chia tách public route và private route ( public / jwt )

### Xây dựng tính năng quản lý người dùng

- CRUD user
- Đổi mật khẩu xác thực qua OTP (Chưa làm)
