# TEST-61

Mở [index.html](index.html) bằng trình duyệt hỗ trợ WebGL 2 để xem robot 3D ngoại tuyến. Tệp này luôn chứa bản mới nhất. [VERSION](VERSION) ghi số phiên bản đang dùng.

Kéo để xoay mô hình, cuộn để thu phóng và bấm **R** để về góc nhìn ban đầu.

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
