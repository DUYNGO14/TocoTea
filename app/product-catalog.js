import { menuGroups } from "./catalog";

const descriptions = {
  dau: "Vị dâu chua nhẹ cân bằng với lớp kem sữa mềm mịn. Dâu Kem Sữa có vị trái cây dịu, với phần kem béo hơn ở ngụm đầu.",
  matcha: "Matcha Kem Sữa có hương trà xanh và hậu vị thanh. Lớp kem làm vị trà dịu hơn, phù hợp khi bạn muốn một ly có vị béo nhẹ.",
  cacao: "Cacao Trân Châu kết hợp vị cacao đậm với trân châu dai mềm. Hương cacao rõ trong nền sữa, còn trân châu tạo độ dai ở mỗi ngụm.",
  caramel: "Caramel Kem Sữa có hương caramel thơm, vị ngọt dịu và lớp kem mịn. Đây là một lựa chọn thiên về vị sữa và caramel.",
  classic: "Trà Sữa Đường Nâu có nền trà sữa béo và hương đường nâu. Vị ngọt đậm dần khi đường nâu hòa cùng trà sữa.",
  berry: "Dâu Đậm Vị nổi bật hơn Dâu Kem Sữa ở phần sốt dâu. Thạch giòn tạo thêm kết cấu bên cạnh vị chua ngọt của dâu.",
  "tra-dao-sa": "Trà Đào Sả kết hợp vị đào chua ngọt và mùi sả thoảng. Hương sả làm rõ vị trà đá mà vẫn giữ vị đào ở hậu vị.",
  "tra-tac-mat-ong": "Trà Tắc Mật Ong có vị tắc chua thanh và vị ngọt nhẹ của mật ong. Vị chua nổi bật ở ngụm đầu, sau đó dịu dần.",
  "tra-vai": "Trà Vải có vị vải ngọt dịu trên nền trà thanh. Hương trái cây nhẹ, phù hợp khi bạn muốn một ly trà đá có hậu vị ngọt nhẹ.",
  "tra-trai-cay-nhiet-doi": "Trà Trái Cây Nhiệt Đới nổi bật với vị cam chua nhẹ và dâu ngọt dịu trên nền trà đá. Hương vị luân phiên giữa các loại trái cây.",
  "tra-dau-chanh-day": "Trà Dâu Chanh Dây có vị dâu ngọt dịu và hương chanh dây chua thơm. Đây là lựa chọn thiên về vị trái cây rõ và chua hơn trà vải.",
  "tra-o-long-man": "Trà Ô Long Mận kết hợp hương trà ô long và vị mận chua nhẹ. Vị trà vẫn rõ ở hậu vị sau vị chua ngọt của mận.",
  "luc-tra-hoa-nhai": "Lục Trà Hoa Nhài có nền trà xanh thanh nhẹ và hương nhài. Hương hoa nổi rõ khi uống lạnh, với hậu vị dịu của trà xanh.",
  "tra-sen-nhan": "Trà Sen Nhãn kết hợp hương sen dịu và vị nhãn ngọt thanh. Vị nhãn bổ sung độ ngọt nhẹ cho nền trà hoa.",
  "ca-phe-phin-den-da": "Cà Phê Phin Đen Đá có vị cà phê phin đậm, dùng lạnh với đá. Đây là lựa chọn cho người muốn vị cà phê rõ hơn các món có sữa hoặc kem.",
  "ca-phe-sua-da": "Cà Phê Sữa Đá kết hợp cà phê đậm và sữa đặc. Vị sữa làm dịu cà phê mà vẫn giữ hương cà phê trong hậu vị.",
  "bac-xiu-da": "Bạc Xỉu Đá nổi bật với vị sữa béo dịu và chút hương cà phê. Vị cà phê nhẹ hơn so với Cà Phê Sữa Đá.",
  "ca-phe-kem-muoi": "Cà Phê Kem Muối có nền cà phê đậm và lớp kem béo mịn với chút vị mặn. Lớp kem cân bằng vị cà phê khi uống cùng.",
  "ca-phe-dua": "Cà Phê Dừa kết hợp vị cà phê đậm và vị dừa béo. Hương dừa nổi bật hơn các món cà phê pha với sữa đặc hoặc kem muối.",
};

export const products = menuGroups.flatMap((group) => group.items.map((item) => ({
  ...item,
  slug: item.slug ?? item.id,
  group: group.id,
  category: group.label,
  description: descriptions[item.id],
})));

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}
