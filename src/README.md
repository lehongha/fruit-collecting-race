# 🍎🍌🍓 Fruit Collecting Race

Một trò chơi thú vị dành cho trẻ em từ 5-6 tuổi, nơi hai người chơi thi đua thu thập trái cây!

## 🎮 Cách chơi

### Mục tiêu
- Hai người chơi thi đua thu thập trái cây trong 60 giây
- Mỗi người chơi chỉ được thu thập loại trái cây được chỉ định
- Người chơi có điểm cao nhất sẽ thắng!

### Điều khiển
**Player 1 (Bên trái):**
- Sử dụng nút mũi tên bên trái hoặc phím A/D
- Màu đỏ 🧒

**Player 2 (Bên phải):**
- Sử dụng nút mũi tên bên phải hoặc phím mũi tên
- Màu xanh 👧

### Luật chơi
- ✅ +1 điểm khi bắt đúng trái cây
- ❌ -1 điểm khi bắt sai trái cây
- ⏰ Trò chơi kéo dài 60 giây
- 🏆 Người có điểm cao nhất thắng!

## 🚀 Cách chạy trò chơi

### Yêu cầu
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Cài đặt và chạy

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Chạy trò chơi:**
```bash
npm start
```

3. **Mở trình duyệt:**
Trò chơi sẽ tự động mở tại `http://localhost:3000`

## 🎨 Tính năng

### ✨ Giao diện thân thiện với trẻ em
- Màu sắc tươi sáng và vui nhộn
- Nút bấm lớn, dễ nhấn
- Emoji trái cây dễ nhận biết
- Hiệu ứng âm thanh vui tai

### 🎮 Điều khiển đơn giản
- Nút bấm lớn cho thiết bị cảm ứng
- Hỗ trợ bàn phím cho việc test
- Responsive design cho tablet và mobile

### 🎵 Âm thanh
- Âm thanh khi bắt đúng trái cây
- Âm thanh khi bắt sai trái cây
- Âm thanh chiến thắng

### 📱 Tương thích
- Hoạt động trên mọi trình duyệt hiện đại
- Tối ưu cho tablet và thiết bị cảm ứng
- Responsive design

## 🏗️ Cấu trúc dự án

```
src/
├── components/          # React components
│   ├── Fruit.tsx       # Component hiển thị trái cây
│   ├── Basket.tsx      # Component giỏ đựng
│   ├── ControlButtons.tsx # Nút điều khiển
│   ├── ScoreBoard.tsx  # Bảng điểm
│   ├── GameOver.tsx    # Màn hình kết thúc
│   └── StartScreen.tsx # Màn hình bắt đầu
├── hooks/              # Custom hooks
│   └── useGameLoop.ts  # Game loop logic
├── types/              # TypeScript types
│   └── game.ts         # Game interfaces
├── utils/              # Utility functions
│   └── gameUtils.ts    # Game utilities
├── App.tsx             # Component chính
└── index.tsx           # Entry point
```

## 🛠️ Công nghệ sử dụng

- **React 18** - UI framework
- **TypeScript** - Type safety
- **CSS-in-JS** - Styling
- **Web Audio API** - Âm thanh
- **RequestAnimationFrame** - Smooth animations

## 🎯 Tính năng nâng cao

### 🎨 Giao diện
- Gradient background đẹp mắt
- Animation mượt mà
- Hiệu ứng hover và click
- Countdown trước khi bắt đầu

### 🎮 Gameplay
- Spawn trái cây ngẫu nhiên
- Collision detection chính xác
- Score tracking real-time
- Winner determination

### 📱 UX/UI
- Large touch targets
- Clear visual feedback
- Intuitive controls
- Accessible design

## 🚀 Deployment

Để build cho production:

```bash
npm run build
```

Files build sẽ được tạo trong thư mục `build/` và có thể deploy lên bất kỳ static hosting service nào.

## 🤝 Đóng góp

Dự án này được thiết kế đặc biệt cho trẻ em, vì vậy mọi cải tiến đều cần đảm bảo:
- Giao diện thân thiện với trẻ em
- Điều khiển đơn giản
- Âm thanh vui nhộn
- Màu sắc tươi sáng

## 📄 License

MIT License - Tự do sử dụng và chỉnh sửa!

---

**Chúc các bé chơi vui vẻ! 🎉** 