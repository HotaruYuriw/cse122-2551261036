# Ex22 - Chuyển đổi giao diện Sáng / Tối

Trang web demo cách chuyển đổi giữa hai chế độ giao diện bằng CSS Variables
và JavaScript. Người dùng có thể gạt công tắc để đổi màu nền, chữ, thẻ,
viền và trạng thái hiển thị, đồng thời lưu lựa chọn trên trình duyệt.

## Chức năng

- Chuyển đổi giữa giao diện Sáng và Tối bằng công tắc.
- Thay đổi màu thông qua các biến CSS trong `:root` và class `toi`.
- Chuyển màu nền và chữ mượt bằng `transition`.
- Cập nhật trạng thái `aria-checked`, nhãn công tắc và thông báo truy cập.
- Tự đọc chế độ màu ưu tiên của hệ điều hành khi lần đầu mở trang.
- Lưu chế độ đã chọn bằng `localStorage`.
- Thay đổi bố cục nhỏ gọn trên màn hình tối đa 520px.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần (DOM API và `localStorage`)

## Cách chạy

1. Mở thư mục `ex22`.
2. Mở file `index.html` bằng trình duyệt.

Hoặc mở thư mục bằng Visual Studio Code và chạy với Live Server.

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── light.png
    └── dark.png
```

## Ảnh minh họa

![demo](images/light.png)
![demo](images/dark.png)

## Author

- Name: Nguyễn Đức Huy
- Student ID: 2551261036
- Course: CSE122
- GitHub: https://github.com/hotaruyuriw
