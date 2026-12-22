# TEST-61

Mở [index.html](index.html) bằng trình duyệt hỗ trợ WebGL 2 để xem robot 3D ngoại tuyến. Tệp này luôn chứa bản mới nhất. [VERSION](VERSION) ghi số phiên bản đang dùng.

## V5 · Ngồi vào bàn và gõ laptop

Trong bản V5 đã chỉnh tư thế, khuỷu tay có khoảng hở với thân, cẳng tay gần ngang và cổ tay thẳng theo cẳng tay. Mở [V5 ban đầu](TEST-61-V5-original.html) để đối chiếu.

Robot tự ngồi xuống và đưa tay lên bàn phím. Sau đoạn mở đầu, cảnh gõ được lặp lại. Bấm **R** để phát lại từ đầu.

- Bấm **1** để xem toàn cảnh, **2** để xem bàn tay, **3** để nhìn xuống bàn phím hoặc **4** để quan sát đầu ngón từ phía màn hình laptop.
- Chọn **Đầu ngón** và bấm **1×** hai lần để xem chậm ở **0,25×**. Đèn trên ngón tay và phím đang nhấn cùng sáng màu cam.
- Kéo thanh thời gian để tua. Kéo trên khung hình để xoay và cuộn để thu phóng.
- Chọn **Mô hình** để trở lại chế độ xem robot. Dùng **Prev** và **Next** để chuyển giữa các phiên bản.

## Cập nhật phiên bản

Đặt tệp HTML mới ở ngoài thư mục repo và đặt tên theo số phiên bản kế tiếp. Ví dụ, khi bản hiện tại là V3, chạy lệnh sau từ thư mục gốc của repo với Node.js 18 trở lên.

```sh
node scripts/release.mjs ../TEST-61-V4.html
```

Lệnh này giữ nội dung V3 trong `TEST-61-V3.html`, thay `index.html` bằng V4 và cập nhật `VERSION`. Nếu bản lưu đã tồn tại, lệnh sẽ dừng để tránh ghi đè.

Mở lại `index.html` để kiểm tra, sau đó lưu thay đổi vào Git và đẩy lên GitHub.

```sh
git add index.html TEST-61-V3.html VERSION
git commit -m "Publish TEST-61 V4"
git tag v4
git push origin main v4
```
