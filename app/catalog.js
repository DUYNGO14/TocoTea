import { newDrinkGroups } from "./new-drinks";
import strawberry from "../assets/dau.webp";
import matcha from "../assets/matcha.webp";
import cacao from "../assets/cacao.webp";
import caramel from "../assets/caramel.webp";
import classic from "../assets/duong-nau.webp";
import berry from "../assets/dau-dam.webp";

export const milkTeas = [
  { id: "dau", slug: "dau-kem-sua", name: "Dâu Kem Sữa", note: "Dâu chua dịu, kem sữa mềm mịn", price: 55000, color: "#f9beca", image: strawberry },
  { id: "matcha", slug: "matcha-kem-sua", name: "Matcha Kem Sữa", note: "Hương trà xanh, hậu vị thanh", price: 59000, color: "#dce8a6", image: matcha },
  { id: "cacao", slug: "cacao-tran-chau", name: "Cacao Trân Châu", note: "Cacao đậm, trân châu dai mềm", price: 55000, color: "#efc09e", image: cacao },
  { id: "caramel", slug: "caramel-kem-sua", name: "Caramel Kem Sữa", note: "Caramel thơm, vị ngọt dịu", price: 55000, color: "#f7ce91", image: caramel },
  { id: "classic", slug: "tra-sua-duong-nau", name: "Trà Sữa Đường Nâu", note: "Trà sữa béo, đường nâu thơm", price: 49000, color: "#ebba8e", image: classic },
  { id: "berry", slug: "dau-dam-vi", name: "Dâu Đậm Vị", note: "Sốt dâu đậm, thạch giòn", price: 59000, color: "#f5a695", image: berry },
];

export const menuGroups = [{ id: "milk", label: "Trà sữa", items: milkTeas }, ...newDrinkGroups];

export function productPath(product) {
  return `/san-pham/${product.slug ?? product.id}`;
}
