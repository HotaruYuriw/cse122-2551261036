# Ex14 - 6 kỳ quan thiên nhiên Việt Nam

Trang web giới thiệu 6 cảnh quan thiên nhiên nổi bật của Việt Nam bằng
giao diện dạng lưới. JavaScript đọc dữ liệu trong mảng `kyQuan`, sau đó tạo
tự động các thẻ bài bằng thẻ HTML `article`, `img`, `h2` và `p`.

## Chức năng

- Hiển thị tiêu đề trang và lời giới thiệu.
- Hiển thị 6 kỳ quan thiên nhiên dưới dạng thẻ bài.
- Thêm số thứ tự và mô tả ngắn cho từng kỳ quan.
- Tải ảnh theo dạng lazy loading để tối ưu thời gian tải.
- Thay đổi bố cục thành 3 cột, 2 cột hoặc 1 cột theo kích thước màn hình.
- Tạo hiệu ứng nâng nhẹ và đổ bóng khi di chuột hoặc focus vào thẻ bài.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần (DOM API)

## Cách chạy

1. Mở thư mục `ex14`.
2. Mở file `index.html` bằng trình duyệt.

Hoặc chạy bằng Live Server trong Visual Studio Code.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Danh sách file

| File/Thư mục | Chức năng |
|---|---|
| `index.html` | Khung HTML, phần tử tiêu đề và vùng chứa danh sách kỳ quan |
| `css/style.css` | Bố cục lưới, màu sắc, kiểu chữ, hiệu ứng và giao diện responsive |
| `js/script.js` | Lưu dữ liệu kỳ quan và tạo thẻ bài bằng JavaScript |
| `images/` | Chứa ảnh đại diện của 6 kỳ quan |
| `README.md` | Mô tả bài thực hành và hướng dẫn sử dụng |
## Ảnh demo
![Demo](imagedemo.png)
## Author

* Name: Nguyễn Đức Huy
* Student ID: 2551261036
* Course: CSE122
* GitHub: https://github.com/hotaruyuriw
