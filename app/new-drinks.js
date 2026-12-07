import peach from "../assets/do-uong/tra-dao-sa.webp";
import tropical from "../assets/do-uong/tra-trai-cay-nhiet-doi.webp";
import kumquat from "../assets/do-uong/tra-tac-mat-ong.webp";
import lychee from "../assets/do-uong/tra-vai.webp";
import passionFruit from "../assets/do-uong/tra-dau-chanh-day.webp";
import plum from "../assets/do-uong/tra-o-long-man.webp";
import lotus from "../assets/do-uong/tra-sen-nhan.webp";
import jasmine from "../assets/do-uong/luc-tra-hoa-nhai.webp";
import coconutCoffee from "../assets/do-uong/ca-phe-dua.webp";
import blackCoffee from "../assets/do-uong/ca-phe-phin-den-da.webp";
import layeredCoffee from "../assets/do-uong/bac-xiu-da.webp";
import milkCoffee from "../assets/do-uong/ca-phe-sua-da.webp";
import saltedCoffee from "../assets/do-uong/ca-phe-kem-muoi.webp";

export const newDrinkGroups = [
  {
    id: "fruit-tea",
    label: "Trà trái cây",
    items: [
      { id: "tra-dao-sa", name: "Trà Đào Sả", note: "Vị đào chua ngọt, thoảng hương sả", price: 49000, color: "#f6d5ad", image: peach },
      { id: "tra-tac-mat-ong", name: "Trà Tắc Mật Ong", note: "Tắc chua thanh, mật ong ngọt nhẹ", price: 42000, color: "#f6e1a2", image: kumquat },
      { id: "tra-vai", name: "Trà Vải", note: "Vải ngọt dịu trong nền trà thanh", price: 45000, color: "#f1ddbd", image: lychee },
      { id: "tra-trai-cay-nhiet-doi", name: "Trà Trái Cây Nhiệt Đới", note: "Trà đá với vị cam, dâu và trái cây", price: 52000, color: "#f8cfaa", image: tropical },
      { id: "tra-dau-chanh-day", name: "Trà Dâu Chanh Dây", note: "Dâu ngọt dịu, chanh dây chua thơm", price: 52000, color: "#f6c3bb", image: passionFruit },
      { id: "tra-o-long-man", name: "Trà Ô Long Mận", note: "Trà ô long thơm, mận chua nhẹ", price: 49000, color: "#efd0d8", image: plum },
    ],
  },
  {
    id: "floral-tea",
    label: "Trà hoa",
    items: [
      { id: "luc-tra-hoa-nhai", name: "Lục Trà Hoa Nhài", note: "Trà xanh thanh nhẹ, hương nhài", price: 42000, color: "#e4e9be", image: jasmine },
      { id: "tra-sen-nhan", name: "Trà Sen Nhãn", note: "Hương sen dịu, vị nhãn ngọt thanh", price: 49000, color: "#f5dfbb", image: lotus },
    ],
  },
  {
    id: "coffee",
    label: "Cà phê",
    items: [
      { id: "ca-phe-phin-den-da", name: "Cà Phê Phin Đen Đá", note: "Cà phê phin đậm, dùng với đá", price: 35000, color: "#ebd1ba", image: blackCoffee },
      { id: "ca-phe-sua-da", name: "Cà Phê Sữa Đá", note: "Cà phê đậm vị hòa cùng sữa đặc", price: 39000, color: "#ebccab", image: milkCoffee },
      { id: "bac-xiu-da", name: "Bạc Xỉu Đá", note: "Sữa béo dịu, thơm nhẹ mùi cà phê", price: 42000, color: "#eee0cb", image: layeredCoffee },
      { id: "ca-phe-kem-muoi", name: "Cà Phê Kem Muối", note: "Cà phê đậm, kem muối béo mịn", price: 49000, color: "#e8c7b1", image: saltedCoffee },
      { id: "ca-phe-dua", name: "Cà Phê Dừa", note: "Cà phê thơm đậm cùng vị dừa béo", price: 49000, color: "#ebddc6", image: coconutCoffee },
    ],
  },
];
