# TEST-61

Mở [index.html](index.html) bằng trình duyệt hỗ trợ WebGL 2 để xem robot 3D ngoại tuyến. Tệp này luôn chứa bản mới nhất. [VERSION](VERSION) ghi số phiên bản đang dùng.

## V8 · Neural Lab

Trang mở ở **T-pose** tĩnh, nhìn chính diện toàn thân. Kéo để xoay và cuộn để thu phóng. Nhấn **Play scene** để phát từ đầu hoặc **T-pose** để trở về mô hình tĩnh. Trong cảnh, cuộn xuống hoặc bấm **−** để lùi từ góc cận ra toàn thân. Nhấn **Auto** để tiếp tục đổi góc tự động.

Cảnh dài 60 giây bắt đầu khi TEST-61 đã ngồi vào bàn. Robot nhập lệnh, xoay cần điều khiển và bấm nút. Màn hình mô phỏng hai lần xử lý `rawcap001.dat`. Lần đầu báo lỗi. Lần thứ hai cảnh báo quá nhiệt rồi trả kết quả. Các lệnh có dấu nhắc `tty02 $` là nội dung viết thêm cho những đoạn chỉ thấy tay gõ. Mọi lệnh chỉ hiển thị trong hoạt ảnh.

- Bấm **R** để phát từ đầu với góc máy tự động. Dùng **Space** để dừng hoặc tiếp tục khi con trỏ ở trên cảnh 3D. Bấm **M** hoặc nút loa để bật và tắt tiếng gõ, tiếng bíp và giọng máy. Trình duyệt cần một lần tương tác để phát âm thanh. Tất cả âm thanh đều chạy ngoại tuyến.
- Bấm **2** để theo dõi bàn tay, **5** để đọc màn hình hoặc **6** để xem cả hai. Chọn **Auto** để trở lại các góc quay theo trình tự.
- Từ **00:29** đến **00:45**, sáu lệnh phụ hiện từng ký tự và trả kết quả sau khi nhấn Enter. Chọn **Cả hai** để xem tay và chữ cùng lúc, hoặc **Màn hình** để đọc lại lịch sử lệnh.
- Tua đến **00:08** để nghe báo lỗi, **00:14** để xem thao tác trên cần, **00:27** để xem lệnh chạy lại, **00:34** để nghe cảnh báo nhiệt và **00:45** để thấy kết quả. Bấm **1×** hai lần để xem ở tốc độ **0,25×**.
- Chọn **Auto** và phát từ **00:49** ở tốc độ **1×** để nghe TEST-61 nói “That’s it” rồi “That’s me” ở giây 50 và 56. Dải đèn trên mặt robot chuyển động theo biên độ của giọng tổng hợp.

<details>
<summary>Các bản lưu và hướng dẫn cũ</summary>

Mở [V7](TEST-61-V7.html) để dùng bộ chọn phiên bản cũ hoặc [V6](TEST-61-V6.html) để xem cảnh kéo ghế.

## V6 · Kéo ghế, ngồi xuống và đặt tay lên bàn phím

Robot khuỵu gối, nắm hai tay cầm và kéo ghế lại gần. Sau khi ngồi xuống, robot bước từng chân để đưa ghế vào bàn, nhả từng tay rồi đặt các ngón lên hàng phím cơ sở. Sau đoạn mở đầu, cảnh gõ được lặp lại.

Bấm **R** để phát lại từ đầu, rồi bấm **2** để theo dõi bàn tay từ lúc kéo ghế đến khi gõ. Dùng thanh thời gian để xem lúc kéo ghế ở giây thứ 2, ngồi xuống ở giây thứ 4 và đặt tay ở khoảng giây thứ 8.

- Bấm **1** để xem toàn cảnh, **2** để xem bàn tay, **3** để nhìn xuống bàn phím hoặc **4** để quan sát đầu ngón từ phía màn hình laptop.
- Chọn **Đầu ngón** và bấm **1×** hai lần để xem chậm ở **0,25×**. Đèn trên ngón tay và phím đang nhấn cùng sáng màu cam.
- Kéo thanh thời gian để tua. Kéo trên khung hình để xoay và cuộn để thu phóng.
- Chọn **Mô hình** để trở lại chế độ xem robot. Dùng **Prev** và **Next** để chuyển giữa các phiên bản.

## V5 · Ngồi vào bàn và gõ laptop

Chọn **V5** để đối chiếu chuyển động hoặc mở [V5 đã chỉnh tư thế](TEST-61-V5.html) và [V5 ban đầu](TEST-61-V5-original.html) riêng biệt.

</details>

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
