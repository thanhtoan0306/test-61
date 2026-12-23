# TEST-61

Mở [index.html](index.html) bằng trình duyệt hỗ trợ WebGL 2 để xem robot 3D ngoại tuyến. Tệp này luôn chứa bản mới nhất. [VERSION](VERSION) ghi số phiên bản đang dùng.

## V7 · Neural Lab

Cảnh dài 60 giây bắt đầu khi TEST-61 đã ngồi vào bàn. Robot gõ bảy lệnh, xoay cần điều khiển và bấm nút để điều chỉnh bản đồ dữ liệu. Màn hình laptop mô phỏng tiến trình xử lý, cảnh báo nhiệt và kết quả. Mọi nội dung và tiếng gõ được tạo tại chỗ, không cần mạng.

- Bấm **R** để phát từ đầu với góc máy tự động. Dùng **Space** để dừng hoặc tiếp tục khi con trỏ ở trên cảnh 3D. Bấm **M** hoặc nút loa để bật và tắt tiếng gõ. Trình duyệt cần một lần tương tác để phát âm thanh.
- Bấm **2** để theo dõi bàn tay, **5** để đọc màn hình hoặc **6** để xem cả hai. Chọn **Auto** để trở lại các góc quay theo trình tự.
- Tua đến **00:14** để xem thao tác trên cần và nút, **00:35** để xem cảnh báo nhiệt hoặc **00:52** để xem robot xoay bản đồ. Bấm **1×** hai lần để xem ở tốc độ **0,25×**.
- Muốn xem cảnh kéo ghế, chọn **V6** hoặc mở [bản V6 ngoại tuyến](TEST-61-V6.html).

## V6 · Kéo ghế, ngồi xuống và đặt tay lên bàn phím

Robot khuỵu gối, nắm hai tay cầm và kéo ghế lại gần. Sau khi ngồi xuống, robot bước từng chân để đưa ghế vào bàn, nhả từng tay rồi đặt các ngón lên hàng phím cơ sở. Sau đoạn mở đầu, cảnh gõ được lặp lại.

Bấm **R** để phát lại từ đầu, rồi bấm **2** để theo dõi bàn tay từ lúc kéo ghế đến khi gõ. Dùng thanh thời gian để xem lúc kéo ghế ở giây thứ 2, ngồi xuống ở giây thứ 4 và đặt tay ở khoảng giây thứ 8.

- Bấm **1** để xem toàn cảnh, **2** để xem bàn tay, **3** để nhìn xuống bàn phím hoặc **4** để quan sát đầu ngón từ phía màn hình laptop.
- Chọn **Đầu ngón** và bấm **1×** hai lần để xem chậm ở **0,25×**. Đèn trên ngón tay và phím đang nhấn cùng sáng màu cam.
- Kéo thanh thời gian để tua. Kéo trên khung hình để xoay và cuộn để thu phóng.
- Chọn **Mô hình** để trở lại chế độ xem robot. Dùng **Prev** và **Next** để chuyển giữa các phiên bản.

## V5 · Ngồi vào bàn và gõ laptop

Chọn **V5** để đối chiếu chuyển động hoặc mở [V5 đã chỉnh tư thế](TEST-61-V5.html) và [V5 ban đầu](TEST-61-V5-original.html) riêng biệt.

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
