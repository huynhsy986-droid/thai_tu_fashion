# Review UI/UX — Let's Talk (Nhóm 3)

| | |
|---|---|
| **Link dự án** | https://let-s-talk-project-frontend.vercel.app |
| **Nhóm được review** | Nhóm 3 — Let's Talk |
| **Người review** | Nguyễn Trần Minh Nguyên (TV2, Nhóm 5 — Thai Tu Fashion) |
| **Ngày dùng thử** | 27/11/2026 · lần 2: 29/11/2026 (chơi trọn 1 ván) |
| **Thiết bị** | Chrome trên máy tính, thử thêm cửa sổ hẹp |
| **Trao đổi trực tiếp** | Qua GitHub Issue [#78](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/78) và [bình luận bổ sung trong #47](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/47#issuecomment-7256742095) (lần 2, 29/11/2026); [#47](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/47) trên repo nhóm Let's Talk (Nguyên đăng 26/11/2026); nhóm Let's Talk trả lời 27/11/2026 |

**Phạm vi đã dùng thử:** xem repository; trang chủ (chọn Friends · 10 lượt) → màn chơi → bấm "Start Turn" để rút hoạt động.

Mình là Nguyễn Trần Minh Nguyên (nhóm Thai Tu Fashion). Sau khi xem repository và chạy thử bản deploy trên Vercel, xin gửi đến nhóm một số nhận xét:

**1. Điểm mạnh**
- **Ý tưởng và ngữ cảnh rõ ràng:** party game giúp bạn bè, gia đình bỏ điện thoại xuống để trò chuyện; mục đích dễ hiểu ngay từ trang chủ.
- **Tổ chức repository và quy trình làm việc bài bản:** tách rõ các thư mục (backend, database, docs, frontend, tools, .github), có `.env.example`, tài liệu thiết kế và wireframe trong `docs`, lịch sử commit, branch và PR rõ ràng.
- **Giao diện trực quan:** trang chủ chỉ có 2 bước (chọn nhóm chơi → chọn số lượt) rồi bấm "Start Playing"; nút điều hướng chính dễ nhận diện, màn chơi có bộ đếm "Completed 0 / 10".

**2. Điểm cần cải thiện**
- **Màn hình nhỏ còn chật:** ở màn chơi, chip "Friends" trên thanh đầu trang đè lên logo "LET'S TALK" khi cửa sổ hẹp (~800px).
- **Phản hồi khi chuyển lượt chưa rõ:** bấm "Start Turn" thì dòng "Loading the next activity…" hiện rất nhỏ ở cuối màn hình, xa nút vừa bấm, nên dễ tưởng nút không phản hồi.
- **Đối chiếu repo và bản live:** một số nội dung, tính năng ghi trong tài liệu hoặc commit chưa thấy hiển thị đầy đủ trên bản live.

**3. Đề xuất ưu tiên**
- **Ưu tiên 1:** sửa các lỗi ảnh hưởng trực tiếp tới luồng chơi chính hoặc bố cục trên thiết bị di động.
- **Ưu tiên 2:** cập nhật README với hướng dẫn sử dụng ngắn gọn để người đánh giá dễ test nhanh toàn bộ luồng game.

Cảm ơn nhóm đã chia sẻ bài làm, chúc nhóm hoàn thiện bản demo thật mượt!

## Phản hồi của nhóm được review

Nhóm Let's Talk (Võ Duy Anh — frontend) trả lời trong issue [#47](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/47) ngày 27/11/2026, ghi quyết định cho từng góp ý:

| Góp ý | Quyết định của nhóm Let's Talk | Kết quả |
|---|---|---|
| Chưa có phản hồi tải rõ khi bắt đầu lượt chơi | Đồng ý | Đã sửa, PR [#69](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/pull/69) — hiện trạng thái "đang tải lượt tiếp theo" |
| README thiếu hướng dẫn test nhanh | Đồng ý | Đã thêm mục "Test nhanh", PR [#70](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/pull/70) |
| Tài liệu/commit chưa khớp bản live | Đồng ý một phần | Ghi rõ Custom Deck chưa có trên bản live, sửa câu README về kết quả Playwright (PR [#70](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/pull/70)); bảng đối chiếu wireframe ↔ live chưa làm |
| Màn hình nhỏ còn chật | Đồng ý, nhưng hoãn | Chưa kịp trước hạn nộp; issue vẫn mở cho việc tăng vùng bấm và cỡ chữ trên mobile |

Nhóm Let's Talk ghi lại toàn bộ trong `docs/peer-review/received-feedback.md` của repo họ.

## Lần 2 — 29/11/2026: chơi trọn 1 ván, máy tính và điện thoại

Đã gửi cho nhóm Let's Talk qua issue [#78](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/78) và [bình luận bổ sung trong #47](https://github.com/nguyenbaphat59-del/Let-s-Talk-project/issues/47#issuecomment-7256742095) (Nguyên đăng 29/11/2026, kèm 3 ảnh: trang Game Complete, chip đè logo ở 1024px, ngôi sao đè chữ trên mobile).

**Phạm vi:** trang chủ → Friends · 10 lượt → Start Playing → bỏ qua intro → START TURN → Pick Your Fate → Truth → Complete → End Game → xác nhận → trang Game Complete. Thử ở 1024px, 1366px và điện thoại 375px.

| # | Trang | Quan sát | Đề xuất |
|---|---|---|---|
| 1 | Game Complete | Chơi xong 1/10 hoạt động, bỏ qua 0, nhưng trang không hiện tóm tắt ván chơi, chỉ có "Great Conversations!" | Hiện số hoạt động đã hoàn thành / bỏ qua |
| 2 | Màn chơi, rộng 1024px | Chip "Friends" đè lên logo "LET'S TALK" khoảng 65px (đo vị trí hai phần tử); ở 1366px không đè | Thêm breakpoint cho thanh đầu trang |
| 3 | Màn chơi, điện thoại 375px | Thanh trạng thái 8px ("COMPLETED 0 / 10", "PICK YOUR FATE"), mô tả lựa chọn 10px | Chữ tối thiểu 12px |
| 4 | Màn chơi, điện thoại 375px | Nút "HOW TO PLAY" cao 34px, "Exit" / "End Game" 40px | Vùng bấm ≥ 44px |
| 5 | Game Complete | Câu "The questions may end, but the memories stay." 10px (mobile), chữ nghiêng màu `#d3c4e8` | Tăng cỡ chữ, bỏ nghiêng |
| 6 | Màn chơi, điện thoại | Hình ngôi sao trang trí đè lên chữ "randomly" trong câu giới thiệu | Đặt ngôi sao ra ngoài vùng chữ |

**Đã cải thiện so với lần 1:** nút START TURN mờ đi khi đang tải (PR #69); README có mục "Test nhanh" (PR #70); sau mỗi lượt có thông báo chuyển máy cho người tiếp theo.
