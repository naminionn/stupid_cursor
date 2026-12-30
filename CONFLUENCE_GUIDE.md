# 🐾 Cat Cursor 3D Desktop — Hướng dẫn sử dụng & Tài liệu kỹ thuật

> **Tóm tắt:** Ứng dụng Desktop nhẹ chạy trên Windows, hiển thị thú cưng 3D phong cách sticker có khung xương chuyển động (`Three.js SkinnedMesh`) chạy theo con trỏ chuột toàn màn hình, hỗ trợ đa màn hình khác tỉ lệ DPI (laptop + màn hình rời) và chạy hoàn toàn offline.

---

## 1. Tính năng nổi bật

- **3D liền khối & khung xương chuyển động thật (`Three.js SkinnedMesh`):**
  - Toàn bộ thân, 4 chân và đuôi 4 đốt được gắn xương phân cấp (`pelvis → spine → chest → neck → head`, 4 chân, đuôi) và biến dạng liền mạch 1 khối.
  - Tự động xoay **360°** theo hướng di chuyển của chuột ở góc nhìn 3/4 isometric.
  - Có chế độ **Hiện khung xương 3D (Show Bones)** để xem trực tiếp bộ xương màu hoạt động theo thời gian thực.
- **17 nhân vật & thú cưng với tạo hình 3D riêng biệt:**
  - **Chibi Thor:** Mũ bạc có đôi cánh 3D, râu tóc vàng, giáp Asgard 6 đĩa bạc, áo choàng đỏ phấp phới không cắt vào thân và búa Mjolnir. **Đi bộ** khi di chuột chậm, **cầm Mjolnir bay kèm tia sét** khi di chuột nhanh, **click chuột trái quăng Mjolnir**, **click chuột phải quăng rìu Stormbreaker** (`FOR ASGARD!`)!
  - **Chibi Iron Man:** Giáp đỏ-vàng ánh kim, mắt LED xanh & lò phản ứng Arc Reactor phát sáng trước ngực. **Đi bộ** khi di chuột chậm, **bay ngang siêu thanh với 2 ống phản lực plasma dưới chân** khi di chuột nhanh, và **click chuột bên nào thì giơ tay bên đó bắn chưởng Repulsor xanh-trắng (`REPULSOR!`)**!
  - **Chibi Captain America:** Mũ xanh chữ **A** trắng & đôi cánh 3D, giáp xanh ngôi sao trắng + sọc đỏ trắng, găng & ủng đỏ, khiên Vibranium đỏ-trắng-xanh trên tay trái. **Đi bộ** khi di chuột chậm, **lái xe mô tô phân khối lớn 3D** (lốp béo, ống xả crôm phun lửa & khói, khiên đeo sau lưng) khi di chuột nhanh, và **click chuột bên nào thì vung tay bên đó ném khiên xoay boomerang (`AVENGERS!`)**!
  - **Chibi Draconia Malfoy:** Tóc vàng dài rẽ ngôi mái bay, khuyên tai vòng đen, mắt xanh lục bảo, đồng phục Slytherin (áo choàng đen lót xanh, áo len xám, cà vạt sọc xanh-bạc, váy xếp ly) và đũa thần trên tay. **Đi bộ** khi di chuột chậm, **cưỡi chổi Nimbus bay trên không kèm bụi sao** khi di chuột nhanh, và **mặt nghiêm nghị vung đũa bắn chưởng phép xanh (`STUPEFY!`)** mỗi khi click chuột!
  - **Chibi Spider-Man:** Mặt nạ đỏ có lưới mạng nhện & cặp mắt trắng viền đen, đồ đỏ-xanh biểu tượng nhện đen. **Đi bộ** khi di chuột chậm, **đu tơ bay trên không (`Web-Swing`)** khi di chuột nhanh, và **giơ tay bắn tơ + mạng nhện (`THWIP!`)** mỗi khi click chuột!
  - **Chibi Dr. Doom:** Mũ trùm & áo choàng xanh rêu bay theo gió, 2 khóa cổ vàng, thắt lưng nâu khóa vàng, mặt nạ sắt có đinh tán & mắt hổ phách bật xanh lục. **Đi bộ** khi di chuột chậm, **bay lơ lửng kèm làn sương mờ xanh lá ma mị** khi di chuột nhanh, và **click chuột phóng chưởng ma giáo vòng trận pháp lục giác + sét xoắn đen-xanh (`DOOM!`)**!
  - **Bộ ba Chiikawa chuẩn nguyên tác (dáng đầu tròn to bè, bụng nhỏ, mắt chấm trắng + vòng cung cười, má hồng 4 gạch chéo `////`):**
    - **Chiikawa:** Trắng sữa, tai gấu tròn nhỏ, miệng `ω`, đuôi bông trắng (bấm âm lượng kêu **`WA!!`**).
    - **Hachiware:** Mũ mái xanh da trời chia ngôi chữ **八**, tai mèo xanh bo tròn, miệng cười thè lưỡi hồng, đuôi ngắn chóp xanh (bấm âm lượng kêu **`NAA!`**).
    - **Usagi:** Vàng kem be ấm, tai thỏ dài dựng thẳng lót hồng, lông mày vòng cung lớn, miệng cười lém lỉnh, đuôi bông (bấm âm lượng kêu **`YAHA!`**).
  - **Mèo (5 biến thể):** Mèo Mướp Cam, Mèo Đen, Mèo Tuxedo, Mèo Tam Thể, Mèo Trắng.
  - **Chó Shiba:** Mõm dài nhô đặc trưng, má trắng phồng, lưỡi hồng, đuôi cuộn tròn.
  - **Gấu Trúc Đỏ:** Mặt nạ trắng, vệt nâu dưới mắt, tai tròn viền trắng, đuôi xù vằn sọc.
  - **Thỏ Xám:** Dáng quả lê mũm mĩm, chân sau bật nhảy, tai thỏ dài, đuôi bông tròn.
- **Phản ứng tương tác toàn hệ thống Windows:**

| Thao tác trên máy tính | Phản ứng của thú cưng |
| --- | --- |
| Di chuyển chuột chậm / nhanh | Đi bộ (`walk`) / Chạy (`run`) và xoay 3D theo hướng chuột *(riêng **Thor** sẽ **cầm Mjolnir bay kèm tia sét**, **Iron Man** sẽ **bay ngang gắn phản lực ở chân**, **Captain America** sẽ **lái xe mô tô phân khối lớn**, **Dr. Doom** sẽ **bay lơ lửng kèm làn sương mờ xanh lá**, **Spider-Man** sẽ **đu tơ bay trên không**, **Draconia Malfoy** sẽ **cưỡi chổi bay kèm bụi sao** khi di chuột nhanh!)* |
| Click chuột trái / phải | Vồ chân trái / phải kèm hiệu ứng *(**Thor** chuột trái quăng Mjolnir / chuột phải quăng Stormbreaker, **Iron Man** dùng tay cùng bên bắn chưởng Repulsor xanh-trắng, **Captain America** dùng tay cùng bên ném khiên Vibranium boomerang, **Dr. Doom** phóng chưởng ma giáo vòng trận pháp lục giác & sét xoắn đen-xanh, **Spider-Man** giơ tay bắn tơ, **Draconia Malfoy** mặt nghiêm nghị vung đũa bắn chưởng phép xanh!)* |
| Nhấp đúp chuột trái (Double-Click) | **Chiêu đặc biệt (Special Technique — 6 siêu anh hùng):** **Thor** (`AWAKENING RUNE!` hào quang sét & vòng rune), **Iron Man** (`UNIBEAM!` mở cánh Nano sau lưng + bắn tia ngực cực đại), **Spider-Man** (`WEB BLOSSOM!` xoay 360° bắn tơ tứ phía), **Dr. Doom** (`DOOM'S DECREE!` aura xanh lá + vòng phép thuật bao quanh), **Captain America** (`WORTHY!` tay cầm khiên, giơ Mjolnir gọi sét giáng xuống đất), **Draconia Malfoy** (`SECTUMSEMPRA!` liên hoàn kiếm khí bạc-đỏ)! |
| Click chuột giữa | Nhảy vồ bằng cả 2 chân trước |
| Cuộn con lăn chuột (Scroll) | Nhún nhảy phản ứng theo nhịp cuộn |
| Lắc chuột nhẹ | Gừ gừ (`purr`), mắt cười `^ ^` + má hồng |
| Lắc chuột mạnh | Xoay vòng 3D ngã ngửa chóng mặt kèm sao vàng quay trên đầu |
| Để yên chuột | Chuyển động mượt theo từng bước: **Đứng → Ngồi (`sit`) → Hạ ngực nằm cuộn (`lie-down`) → Ngủ sâu (`sleep` + `Zzz`)** |
| Bật nhạc (YouTube, Spotify...) & để yên chuột | **Nhảy theo nhạc (Music React):** Tự nhận diện 3 điệu theo nhịp loa — **Nhạc buồn** (ủ rũ đung đưa 💧), **Nhạc vui** (nhún nhảy ♪ ♫ ♬), **Rock / EDM mạnh** (nhảy rock **múa lửa** 🔥 🎸). Có thể chọn Tự động hoặc khóa điệu trong Settings! |
| Di chuột lại khi đang ngủ | Vươn vai duỗi lưng thức dậy (`wake-up`) rồi mới chạy theo |
| Nút thử trong Cài đặt / Tray | Hô **`MEOW!`** / **`WA!!`** / **`NAA!`** / **`YAHA!`** / **`DOOM!`** / **`THWIP!`** / **`STUPEFY!`** kèm bong bóng thoại & âm thanh |

- **Hỗ trợ đa màn hình khác tỉ lệ DPI (Mixed-DPI Multi-Monitor):**
  - Tự tạo cửa sổ overlay trong suốt riêng cho từng màn hình (ví dụ laptop 125%/150% + màn hình rời 24" 100%) nên con trỏ khớp chính xác từng pixel khi di chuyển qua lại giữa các màn hình.
- **Chống che chữ & thân thiện khi làm việc (Anti-Obstruction):**
  - **Chế độ `Đi dọc mép dưới màn hình (Taskbar Pet)`:** Nhân vật chạy qua lại dọc thanh Taskbar theo chuột — **0% che code hay văn bản**!
  - **Tự làm mờ thông minh (`Auto-Fade`):** Khi bạn đưa chuột lại gần nhân vật để đọc/chọn chữ, nhân vật tự động mờ xuống `22%` để nhìn xuyên thấu chữ rõ ràng.
  - **Tùy chỉnh linh hoạt:** Chỉnh **Kích thước (30% – 180%)**, **Độ trong suốt (25% – 100%)**, **Khoảng cách với chuột (25px – 180px)**, **Độ béo (Chubbiness)**, **Màu lông tùy chỉnh**, **Viền trắng Sticker**, **Điểm ngắm đầu chuột**.
  - Tùy chọn **Ẩn khi chụp/quay màn hình** (*Exclude from screenshots*) — tiện lợi khi share màn hình họp online.
  - Chạy **100% offline**, không gửi dữ liệu ra ngoài.

---

## 2. Yêu cầu hệ thống

- **Hệ điều hành:** Windows 10 / Windows 11 (64-bit) — dùng trực tiếp **Microsoft Edge WebView2** & **.NET Framework** có sẵn của Windows.
- **Không cần cài thêm bất kỳ phần mềm nào:** Không cần Node.js, không cần Python, không cần chạy lệnh cài đặt. Gói `.zip` siêu nhẹ (~0.51 MB), tải về giải nén và nhấp đúp chạy ngay!

---

## 3. Hướng dẫn cài đặt & sử dụng nhanh

1. **Giải nén** file `CatCursor3D-Windows-Portable.zip` vào một thư mục bất kỳ (ví dụ `D:\Tools\CatCursor3D\`).
   - *Lưu ý quan trọng khi tải từ trình duyệt / Confluence:* Trước khi giải nén, hãy **click chuột phải vào file `.zip` → chọn `Properties` → tích chọn `Unblock` (ở góc dưới cùng) → bấm `OK`**, rồi mới giải nén. (Nếu Windows SmartScreen hiện cảnh báo *"Windows protected your PC"*, bấm **`More info` → `Run anyway`**).
2. **Khởi chạy:** Nhấp đúp vào file **`CatCursor3D.exe`**.
   - Nếu ứng dụng đang chạy ngầm sẵn, nhấp đúp `CatCursor3D.exe` lần nữa sẽ tự động mở lại cửa sổ Cài đặt.
3. Cửa sổ **Cài đặt (Settings)** sẽ mở lên cùng với thú cưng chạy trên màn hình:
   - Chọn loài thú cưng, chỉnh độ béo, kích thước, màu lông, âm thanh theo ý thích.
   - Bấm **Thu gọn** (hoặc đóng cửa sổ Cài đặt bằng nút `X`) → ứng dụng sẽ thu nhỏ xuống **khay hệ thống (System Tray)** ở góc phải thanh Taskbar, thú cưng vẫn tiếp tục chạy.
4. **Mở lại Cài đặt / Thoát hẳn:**
   - Nhấp đúp hoặc click chuột phải vào icon **mèo đen mắt vàng** ở khay hệ thống (System Tray).

### Phím tắt nhanh

| Phím tắt | Chức năng |
| --- | --- |
| `Ctrl + Shift + C` | Tạm dừng / Tiếp tục hiển thị thú cưng toàn hệ thống |

---

## 4. Cấu trúc gói Portable & Kiến trúc kỹ thuật

```text
CatCursor3D-Portable/
├── CatCursor3D.exe                   # App Windows native (.NET + WebView2, tích hợp global mouse/keyboard hook & System Tray)
├── CatCursor3D.exe.config            # Cấu hình .NET cho phép nạp WebView2 DLL từ file ZIP tải qua mạng
├── Microsoft.Web.WebView2.Core.dll   # Thư viện WebView2 SDK
├── Microsoft.Web.WebView2.WinForms.dll
├── WebView2Loader.dll
├── overlay.html                      # Cửa sổ overlay trong suốt, xuyên click cho từng màn hình
├── settings.html                     # Giao diện Cài đặt + khung xem trước 3D xoay 360°
├── cat-3d-engine.js                  # Engine 3D Three.js: SkinnedMesh liền khối, bộ xương, sticker outline, Web Audio
├── vendor/
│   └── three.module.js               # Three.js r169 (chạy 100% offline)
└── CONFLUENCE_GUIDE.md               # Tài liệu hướng dẫn này
```

### Điểm nổi bật về kỹ thuật
- **Siêu nhẹ (~0.51 MB zip):** Tận dụng **Microsoft Edge WebView2** tích hợp sẵn trong Windows 10/11 thay vì đóng gói cả trình duyệt Chromium (~120 MB).
- **Xuyên click & luôn nổi trên cùng:** Mỗi màn hình chạy một cửa sổ overlay trong suốt riêng với `WS_EX_LAYERED | WS_EX_TRANSPARENT | WS_EX_TOPMOST`.
- **Đồng bộ đa màn hình khác DPI (`Per-Monitor DPI Aware V2`):** Tọa độ chuột và thú cưng được chuẩn hóa theo kích thước vật lý của từng màn hình (`Screen.AllScreens`) nên không bao giờ bị lệch khi di chuyển giữa laptop (125%/150%) và màn hình rời (100%).
- **An toàn & Minh bạch cho môi trường doanh nghiệp:**
  - **Không dùng keyboard hook (`WH_KEYBOARD_LL`):** Phím tắt `Ctrl + Shift + C` sử dụng API chính thống `RegisterHotKey` của Windows, **tuyệt đối không đọc hay ghi nhận phím gõ** (tránh cảnh báo nhầm keylogger từ antivirus/EDR).
  - **100% offline, không kết nối mạng**, chỉ lưu cấu hình tại `%LocalAppData%\CatCursor3D\settings.json`.
  - Các file DLL WebView2 đều có chữ ký số chính thức từ Microsoft; mã nguồn `CatCursorApp.cs` công khai để IT/Security kiểm tra và tự biên dịch lại nếu cần.
- **Hiệu ứng viền Sticker 3D:** Three.js render nhân vật 3D ra buffer WebGL trong suốt, sau đó lớp Canvas 2D phủ viền trắng die-cut 12 hướng + bóng đổ mềm + hiệu ứng thoại (`MEOW!`, `Zzz`, sao chóng mặt).
- **Âm thanh không cần file ngoài:** Tổng hợp trực tiếp tiếng mèo kêu (`meow`), tiếng vỗ chân (`paw`), tiếng gừ gừ (`purr`) và chóng mặt (`dizzy`) bằng Web Audio API.

---

## 5. Câu hỏi thường gặp (FAQ)

- **Q: Tải file `.zip` từ Confluence về giải nén nhưng nhấp đúp `CatCursor3D.exe` không mở?**
  - **A:** Thường do 1 trong 3 nguyên nhân sau:
    1. **Windows chặn file tải từ mạng:** Click chuột phải file `.zip` → `Properties` → tích **`Unblock`** → `OK` rồi giải nén lại.
    2. **Chưa giải nén mà bấm chạy trực tiếp bên trong file `.zip`:** Phải giải nén toàn bộ thư mục ra ngoài (không chạy trực tiếp bên trong cửa sổ ZIP của Explorer).
    3. **Kiểm tra chi tiết lỗi (nếu có):** Mở `%LocalAppData%\CatCursor3D\error.log` để xem thông báo lỗi cụ thể.
- **Q: Đóng cửa sổ Cài đặt rồi làm sao mở lại hoặc tắt hẳn?**
  - **A:** Click chuột phải vào icon **mèo đen** ở góc phải thanh Taskbar (nếu ẩn hãy bấm mũi tên `^` ở System Tray) rồi chọn **Mở Cài đặt** hoặc **Thoát Cat Cursor**.
- **Q: Khi share màn hình họp online (Teams/Meet/Zoom) có bị lộ con mèo không?**
  - **A:** Bật công tắc **Ẩn khi chụp/quay màn hình** trong phần Cài đặt, thú cưng sẽ tự động ẩn khỏi ảnh chụp và chia sẻ màn hình.
- **Q: Màn hình phụ (24") bị lệch so với laptop?**
  - **A:** Ứng dụng đã tự đồng bộ theo từng màn hình DPI. Nếu bạn vừa cắm thêm hoặc đổi vị trí màn hình trong Windows Display Settings, app sẽ tự động cập nhật lại cửa sổ overlay.
- **Q: Làm sao để tự động chạy cùng Windows?**
  - **A:** Nhấn `Win + R`, gõ `shell:startup` → Enter, sau đó tạo Shortcut của file `CatCursor3D.exe` và dán vào thư mục Startup đó.
