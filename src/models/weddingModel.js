export const DATA = {
  groom: "Trần Tôn",
  bride: "Thuỳ Trang",
  date: "2027-03-21T11:00:00+07:00",
  cover: "", // link ảnh cưới, để trống sẽ hiện khung màu
  photos: ["", "", ""],
  families: [
    { side: "Nhà trai", parents: "Ông Trần Công Triển\nBà Tôn Thị Linh" },
    { side: "Nhà gái", parents: "Ông Hoàng Văn Hoà\nBà Phạm Thị Lan" },
  ],
  events: [
    {
      name: "Lễ vu quy",
      time: "09:00",
      place: "Tư gia nhà trai",
      address: "Tổ 32, Khu phố Thạch Long, xã Kim Long, Tp.Hồ Chí Minh",
    },
    {
      name: "Tiệc cưới",
      time: "11:00",
      place: "Nhà hàng Lê Hoà",
      address: "Khu phố Thạch Long, xã Kim Long, Tp.Hồ Chí Minh",
    },
  ],
  music: "", // link file mp3 của bạn; để trống sẽ dùng giai điệu tự tạo
  story: [
    [
      "10-2026",
      "Trong một buổi cafe, tôi đi chung với đám bạn thời cấp 3, và tình cờ gặp cổ. Hai bên ngỏ lời làm quen, và chúng tôi bắt đầu trò chuyện với nhau.❤️, chỉ vì lỡ cụng đầu nhau🤣😂",
    ],
    ["11-2026", "Chuyến đi biển đầu tiên của hai đứa, do cổ ngỏ lời🤣😂, tổ chức sinh nhật cho cổ, và tôi cũng ngỏ lời với cổ.❤️"],
    ["12-2026", "Cổ ngỏ ý, bật đèn xanh, và cái gì đến nó cũng đến, chúng tôi chính thức là một cặp đôi.❤️"],
  ],
  dress: ["#4a3226", "#c4a889", "#ede6dd", "#ffffff"],
  bank: { name: "MBBank", number: "0337703026", owner: "TRAN TON" },
};

export function getCalendar() {
  const [y, m, d] = DATA.date.slice(0, 10).split("-").map(Number);
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7; // tuần bắt đầu từ Thứ 2
  return { y, m, d, offset, days: new Date(y, m, 0).getDate() };
}

export function getCountdown(now) {
  const left = Math.max(0, new Date(DATA.date) - now) / 1000;
  return [
    ["ngày", left / 86400],
    ["giờ", (left / 3600) % 24],
    ["phút", (left / 60) % 60],
    ["giây", left % 60],
  ];
}

export const mapUrl = (address) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(address);
