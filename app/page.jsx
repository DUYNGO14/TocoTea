"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Hero from "./hero";
import { newDrinkGroups } from "./new-drinks";
import { usePageMotion } from "./use-page-motion";
import { useCartFlight } from "./use-cart-flight";
import { totalCart, updateCart } from "../lib/shop.mjs";
import { makeRecipe, sizes, toppingPrice } from "../lib/recipe.mjs";
import { vietnamOutline } from "../lib/vietnam-map.mjs";
import strawberry from "../assets/dau.webp";
import matcha from "../assets/matcha.webp";
import cacao from "../assets/cacao.webp";
import caramel from "../assets/caramel.webp";
import classic from "../assets/duong-nau.webp";
import berry from "../assets/dau-dam.webp";
import pearl from "../assets/pearl.webp";
import leaf from "../5_anh_tra_sua_rieng/Dewy Green Tea Leaf Sprig-1.png";
import lychee from "../5_anh_tra_sua_rieng/Dewy Lychee Duo Cutout-2.png";
import lotus from "../5_anh_tra_sua_rieng/Lotus Seed with Green Sprout-3.png";
import jelly from "../assets/jelly-gold.webp";
import whiteJelly from "../assets/jelly-white.webp";
import brownJelly from "../assets/jelly-brown.webp";
import plum from "../assets/nong-san/man-hau.webp";
import orange from "../assets/nong-san/cam-bu.webp";
import coffee from "../assets/nong-san/ca-phe.webp";
import freshStrawberry from "../assets/nong-san/dau-tay.webp";
import coconut from "../assets/nong-san/dua-xiem.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const drinks = [
  { id: "dau", name: "Dâu Kem Sữa", note: "Dâu chua dịu, kem sữa mềm mịn", price: 55000, color: "#f9beca", image: strawberry },
  { id: "matcha", name: "Matcha Kem Sữa", note: "Hương trà xanh, hậu vị thanh", price: 59000, color: "#dce8a6", image: matcha },
  { id: "cacao", name: "Cacao Trân Châu", note: "Cacao đậm, trân châu dai mềm", price: 55000, color: "#efc09e", image: cacao },
  { id: "caramel", name: "Caramel Kem Sữa", note: "Caramel thơm, vị ngọt dịu", price: 55000, color: "#f7ce91", image: caramel },
  { id: "classic", name: "Trà Sữa Đường Nâu", note: "Trà sữa béo, đường nâu thơm", price: 49000, color: "#ebba8e", image: classic },
  { id: "berry", name: "Dâu Đậm Vị", note: "Sốt dâu đậm, thạch giòn", price: 59000, color: "#f5a695", image: berry },
];

const [saltCoffee, lotusTea, peachTea] = ["ca-phe-kem-muoi", "tra-sen-nhan", "tra-dao-sa"].map((id) =>
  newDrinkGroups.flatMap((group) => group.items).find((drink) => drink.id === id));

const heroSlides = [
  { drink: drinks[2], title: "Mềm tan", accent: "là mê", description: "Cacao đậm vị, kem sữa mềm mịn và trân châu dai." },
  { drink: drinks[1], title: "Matcha", accent: "thanh mát", description: "Matcha thơm dịu, kem sữa mềm mịn, hậu vị thanh." },
  { drink: drinks[0], title: "Vị dâu", accent: "chua ngọt", description: "Vị dâu chua nhẹ hòa cùng lớp kem sữa mịn." },
  { drink: saltCoffee, cutout: true, label: "Cà phê", title: "Cà phê", accent: "kem muối", description: "Cà phê đậm vị, lớp kem muối béo mịn." },
  { drink: lotusTea, cutout: true, label: "Trà hoa", title: "Trà sen", accent: "ngọt thanh", description: "Hương sen dịu hòa với vị ngọt thanh của nhãn." },
  { drink: peachTea, cutout: true, label: "Trà trái cây", title: "Trà đào", accent: "thơm sả", description: "Đào chua ngọt, thoảng hương sả trong ly trà đá." },
];

const menuGroups = [{ id: "milk", label: "Trà sữa", items: drinks }, ...newDrinkGroups];
const menuCategories = [
  { id: "all", label: "Tất cả", count: menuGroups.reduce((total, group) => total + group.items.length, 0) },
  ...menuGroups.map(({ id, label, items }) => ({ id, label, count: items.length })),
];

const regions = [
  { name: "Thái Nguyên", ingredient: "Lá trà xanh", note: "Hương trà thanh và hậu vị dịu.", image: leaf, x: 178, y: 87.5, labelX: 226, labelY: 60 },
  { name: "Bắc Giang", ingredient: "Vải thiều", note: "Vị ngọt thanh và hương hoa nhẹ.", image: lychee, x: 187.8, y: 96.2, labelX: 244, labelY: 116 },
  { name: "Mộc Châu", ingredient: "Mận hậu", note: "Vị chua ngọt và thịt quả giòn.", image: plum, x: 140, y: 104, labelX: 27, labelY: 104, source: "https://nongthonmoi.hatinh.gov.vn/thong-tin-khac/Cay-man-hau-tren-cao-nguyen-Moc-Chau-81853.html" },
  { name: "Hà Tĩnh", ingredient: "Cam bù", note: "Cam bù Hương Sơn thơm, mọng nước và có vị ngọt thanh.", image: orange, x: 155, y: 174, labelX: 46, labelY: 174, source: "https://nongthonmoi.hatinh.gov.vn/Tinh/Cam-bu-Huong-Son-44065.html" },
  { name: "Đắk Lắk", ingredient: "Cà phê", note: "Cà phê là một trong những cây trồng chủ lực của Đắk Lắk.", image: coffee, x: 259, y: 312, labelX: 320, labelY: 297, source: "https://baodaklak.vn/kinh-te/202608/nang-cao-vi-the-nong-san-dak-lak-9ee0e7c/" },
  { name: "Đà Lạt", ingredient: "Dâu tây", note: "Dâu tây là nông sản đặc trưng của vùng cao nguyên Đà Lạt.", image: freshStrawberry, x: 258, y: 333, labelX: 329, labelY: 350, source: "https://vietnam.travel/vi/things-to-do/farm-tours-flowers-strawberries-and-coffee-agrotourism-dalat/" },
  { name: "Đồng Tháp", ingredient: "Hạt sen", note: "Vị bùi nhẹ, hợp cùng trà sữa.", image: lotus, x: 172.3, y: 399.1, labelX: 39, labelY: 370 },
  { name: "Bến Tre", ingredient: "Dừa xiêm xanh", note: "Dừa xiêm xanh được trồng để lấy nước uống ở vùng Bến Tre.", image: coconut, x: 195, y: 407, labelX: 248, labelY: 429, source: "https://moit.gov.vn/tin-tuc/xuc-tien-thuong-mai/dua-xiem-xanh-dac-san-noi-tieng-cua-tinh-ben-tre.html" },
];

const toppings = [
  { id: "pearl", name: "Trân châu", image: pearl },
  { id: "gold", name: "Thạch vàng", image: jelly },
  { id: "white", name: "Thạch trắng", image: whiteJelly },
  { id: "brown", name: "Thạch cacao", image: brownJelly },
];

const formatPrice = (amount) => new Intl.NumberFormat("vi-VN").format(amount) + "đ";

function BagIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 8h14l2 13H3L5 8Zm4 1V6a3 3 0 1 1 6 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>;
}

function Cup({ drink, hero = false, cutout = false }) {
  return <Image className="cup" data-drink={drink.id} data-art={cutout ? "cutout" : undefined} src={drink.image} alt={drink.name}
    preload={hero} sizes={hero ? "(max-width: 700px) 94vw, 490px" : "(max-width: 700px) 75vw, 360px"} />;
}

function DrinkMenu({ category, onCategoryChange, onAdd }) {
  return (
    <section className="menu shell" id="menu">
      <div className="menu-heading">
        <div className="menu-intro">
          <div className="menu-intro-copy"><h2>Thực đơn <em>TocoTea</em></h2><p>Giá minh họa</p></div>
          <div className="menu-showcase" aria-hidden="true">
            <Image src={lotusTea.image} alt="" sizes="180px" />
            <Image src={peachTea.image} alt="" sizes="210px" />
            <Image src={saltCoffee.image} alt="" sizes="180px" />
          </div>
        </div>
        <div className="menu-filters" role="group" aria-label="Lọc theo nhóm đồ uống">
          {menuCategories.map((item) => (
            <button key={item.id} aria-pressed={category === item.id}
              aria-controls="danh-sach-mon" onClick={() => onCategoryChange(item.id)}>
              {item.label}<span className="menu-filter-count" aria-hidden="true">{item.count}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="menu-groups" id="danh-sach-mon">
        {menuGroups.map((group) => (
          <section className="menu-group" key={group.id} aria-labelledby={`nhom-${group.id}`}
            hidden={category !== "all" && category !== group.id}>
            <div className="menu-group-heading">
              <h3 id={`nhom-${group.id}`}>{group.label}</h3>
              <span>{group.items.length} món</span>
            </div>
            <div className="menu-grid">
              {group.items.map((option) => (
                <article key={option.id} className="menu-card" id={`mon-${option.id}`} style={{ "--card": option.color }}>
                  <div className="card-art">
                    <Cup drink={option} cutout={group.id !== "milk"} />
                  </div>
                  <div className="card-copy">
                    <h4>{option.name}</h4><p>{option.note}</p>
                    <div className="card-order">
                      <strong>{formatPrice(option.price)}</strong>
                      <button onClick={(event) => onAdd(
                        { id: option.id, name: option.name, price: option.price },
                        event.currentTarget.closest(".menu-card").querySelector(".cup"),
                      )} aria-label={`Thêm ${option.name} vào giỏ`}>Thêm <span aria-hidden="true">+</span></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function Origins() {
  const [selected, setSelected] = useState(null);
  const [scrollEnds, setScrollEnds] = useState({ atStart: true, atEnd: true });
  const origins = useRef(null);
  const section = useRef(null);
  const regionList = useRef(null);
  const trigger = useRef(null);
  const active = selected === null ? null : regions[selected];

  function toggleRegion(index, event) {
    trigger.current = event.currentTarget;
    setSelected((current) => current === index ? null : index);
  }

  function closeRegion() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }

  const isOpen = Boolean(active);
  useEffect(() => {
    const list = regionList.current;
    function updateScrollEnds() {
      const { scrollLeft, scrollWidth, clientWidth } = list;
      const atStart = scrollLeft <= 1;
      const atEnd = scrollLeft + clientWidth >= scrollWidth - 1;
      setScrollEnds((current) => current.atStart === atStart && current.atEnd === atEnd
        ? current : { atStart, atEnd });
    }
    const observer = new ResizeObserver(updateScrollEnds);
    observer.observe(list);
    for (const chip of list.children) observer.observe(chip);
    list.addEventListener("scroll", updateScrollEnds, { passive: true });
    updateScrollEnds();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateScrollEnds);
    };
  }, []);

  function scrollRegions(direction) {
    const list = regionList.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * list.clientWidth, behavior: reduced ? "instant" : "smooth" });
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (selected === null) return;
    const list = regionList.current;
    const button = list.children[selected];
    const bounds = list.getBoundingClientRect();
    const chip = button.getBoundingClientRect();
    const distance = chip.left < bounds.left + 4 ? chip.left - bounds.left - 4
      : chip.right > bounds.right - 4 ? chip.right - bounds.right + 4 : 0;
    if (distance) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollBy({ left: distance, behavior: reduced ? "instant" : "smooth" });
    }
  }, [selected]);

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: {
        trigger: section.current, start: "top 89%", end: "bottom 67%", scrub: 0.45,
      } })
        .from(".map-land", { opacity: 0.4, duration: 0.45 }, 0)
        .fromTo(".map-route", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "none" }, 0)
        .fromTo(".map-marker", { "--light": 0.16 }, { "--light": 1, duration: 0.26, stagger: { amount: 0.78 }, ease: "none" }, 0.11);
    });
    return () => motion.revert();
  }, { scope: section });

  useGSAP(({ selector }) => {
    if (selected === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(selector(".region-current-title"), { y: 23, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity",
      }, 0)
      .fromTo(selector(".map-produce-image"), { y: 8, opacity: 0, scale: 0.81 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.39, clearProps: "transform,opacity",
      }, 0);
  }, { scope: origins, dependencies: [selected], revertOnUpdate: true });

  return (
    <section className="origins shell" id="nguon-goc" ref={origins} onKeyDown={(event) => {
      if (event.key === "Escape" && active) closeRegion();
    }}>
      <div ref={section} className="map-panel">
        <span className="map-caption">BẢN ĐỒ NÔNG SẢN</span>
        <svg className="map-shape" viewBox="0 0 420 490" role="img" aria-label="Bản đồ minh họa Việt Nam có Hoàng Sa và Trường Sa">
          <defs><linearGradient id="land-color" x2="0" y2="1"><stop stopColor="#edf1d5"/><stop offset="1" stopColor="#d4e4b7"/></linearGradient></defs>
          <path className="map-land" d={vietnamOutline} />
          <path className="map-route" pathLength="1" d="M178 87.5l9.8 8.7Q165 106 140 104Q162 141 155 174Q208 236 242 268T259 312L258 333Q234 377 172.3 399.1L195 407" />
          {regions.map((region) => <path className="map-leader" key={region.name}
            d={`M${region.x} ${region.y}L${region.labelX < region.x ? region.labelX + 75 : region.labelX} ${region.labelY}`} />)}
          <g className="map-archipelago" aria-label="Quần đảo Hoàng Sa">
            <circle cx="347" cy="227" r="1.9" /><circle cx="355" cy="232" r="2.2" /><circle cx="364" cy="230" r="1.5" />
            <text x="355" y="249">QĐ. Hoàng Sa</text>
          </g>
          <g className="map-archipelago" aria-label="Quần đảo Trường Sa">
            <circle cx="350" cy="422" r="1.5" /><circle cx="363" cy="432" r="2.2" /><circle cx="381" cy="421" r="1.7" /><circle cx="391" cy="410" r="1.6" />
            <text x="368" y="451">QĐ. Trường Sa</text>
          </g>
        </svg>
        {regions.map((region, index) => (
          <div className="map-marker" key={region.name} data-active={selected === index}>
            <span className="map-dot" aria-hidden="true" style={{ left: region.x / 4.2 + "%", top: region.y / 4.9 + "%" }} />
            <button className="map-pin" aria-pressed={selected === index} aria-controls="nong-san-chi-tiet"
              style={{ left: region.labelX / 4.2 + "%", top: region.labelY / 4.9 + "%" }}
              onClick={(event) => toggleRegion(index, event)}>{region.name}</button>
          </div>
        ))}
        {active && <div className="map-produce" key={active.name} data-south={active.y > 245}
          style={{ left: active.x / 4.2 + "%", top: active.y / 4.9 + "%" }}>
          <div className="map-produce-image">
            <Image src={active.image} alt={`${active.ingredient} – ${active.name}`} fill loading="eager" sizes="110px" />
          </div>
        </div>}
        <span className="map-credit">Bản đồ minh họa · Natural Earth</span>
      </div>
      <div className="origins-copy">
        <div className="origins-intro">
          <span className="eyebrow"><span>✦</span> NGUYÊN LIỆU VIỆT</span>
          <h2>Từ đất Việt,<br />đến <em>ly trà.</em></h2>
          <p>Khám phá nông sản Việt từ vùng núi phía Bắc đến đồng bằng sông Cửu Long.</p>
        </div>
        <div className="region-detail" id="nong-san-chi-tiet">
          <div aria-live="polite">
            {active ? (
              <div className="region-current" key={active.name}>
                <h3 className="region-current-title">{active.ingredient} từ {active.name}</h3>
                <p className="region-place">{active.name}</p>
                <p>{active.note}</p>
                {active.source && <a href={active.source} target="_blank" rel="noreferrer">Đọc về vùng trồng</a>}
              </div>
            ) : <p className="region-prompt">Chọn một địa danh để xem ảnh nông sản trên bản đồ.</p>}
          </div>
          {active && <button className="region-close" aria-label="Đóng thông tin nông sản" onClick={closeRegion}>×</button>}
        </div>
        <div className="region-picker" role="group" aria-label="Chọn nông sản"
          style={{ "--region-progress": selected === null ? 0 : (selected + 1) / regions.length }}>
          <button type="button" className="region-scroll region-scroll-prev" aria-label="Xem nông sản trước đó"
            aria-controls="danh-sach-nong-san" disabled={scrollEnds.atStart} onClick={() => scrollRegions(-1)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="region-list" id="danh-sach-nong-san" ref={regionList}>
            {regions.map((region, index) => (
              <button key={region.name} className="region-chip"
                aria-label={`${region.ingredient} · ${region.name}`}
                aria-pressed={selected === index} aria-controls="nong-san-chi-tiet" onClick={(event) => toggleRegion(index, event)}>
                <Image src={region.image} alt="" sizes="22px" />
                <span>{region.ingredient}</span>
              </button>
            ))}
          </div>
          <button type="button" className="region-scroll region-scroll-next" aria-label="Xem nông sản tiếp theo"
            aria-controls="danh-sach-nong-san" disabled={scrollEnds.atEnd} onClick={() => scrollRegions(1)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [flavor, setFlavor] = useState(2);
  const [size, setSize] = useState(sizes[0]);
  const [sweetness, setSweetness] = useState(70);
  const [extras, setExtras] = useState([]);
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [menuCategory, setMenuCategory] = useState("all");
  const preview = useRef(null);
  const page = useRef(null);
  const header = useRef(null);
  const bag = useRef(null);
  const cupScale = useRef(null);
  const dialog = useRef(null);
  const drink = drinks[flavor];
  const chosen = toppings.filter((topping) => extras.includes(topping.id));
  const recipe = makeRecipe(drink, size, sweetness, chosen);
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  usePageMotion(page, header);
  const { flyToCart, cancelCartFlight } = useCartFlight();

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [menuCategory]);

  const animatedFlavor = useRef(flavor);
  useGSAP(({ selector }) => {
    if (animatedFlavor.current === flavor) return;
    animatedFlavor.current = flavor;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cup = selector(".mix-cup[data-active=true] .cup");
    gsap.timeline()
      .fromTo(cup, { y: 11, rotation: -5, scale: 0.96 }, {
        y: 0, rotation: 0, scale: 1, duration: 0.54, ease: "back.out(1.35)", clearProps: "transform",
      }, 0)
      .fromTo(selector(".mix-halo"), { scale: 0.94, opacity: 0.48 }, {
        scale: 1, opacity: 1, duration: 0.54, ease: "power2.out", clearProps: "transform,opacity",
      }, 0);
  }, { scope: preview, dependencies: [flavor], revertOnUpdate: true });

  const { contextSafe } = useGSAP(() => {
    gsap.to(cupScale.current, {
      scale: size.scale, duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.43,
      ease: "back.out(1.35)", overwrite: true,
    });
  }, { scope: preview, dependencies: [size] });

  const dropTopping = contextSafe((id) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const clip = preview.current.querySelector(`[data-drop="${id}"]`);
    const pieces = clip.querySelectorAll("img");
    gsap.killTweensOf(pieces);
    gsap.timeline()
      .fromTo(pieces, { y: -245, x: (index) => (index - 1) * 50, rotation: -110, scale: 1.15, autoAlpha: 1 },
        { y: 0, x: (index) => (index - 1) * 13, rotation: 80, scale: 0.77, duration: 0.49, stagger: 0.065, ease: "power2.in" })
      .to(pieces, { y: 32, scale: 0.45, autoAlpha: 0, stagger: 0.055, duration: 0.15 }, "-=0.03");
  });

  function toggleTopping(id) {
    if (extras.includes(id)) {
      setExtras(extras.filter((extra) => extra !== id));
    } else {
      setExtras([...extras, id]);
      dropTopping(id);
    }
  }

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("tocotea-cart") || "[]");
      if (Array.isArray(stored)) setCart(stored.filter((item) => item &&
        typeof item.id === "string" && typeof item.name === "string" &&
        Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try { localStorage.setItem("tocotea-cart", JSON.stringify(cart)); } catch {}
    }
  }, [cart, ready]);

  function openCart() {
    cancelCartFlight();
    setPlaced(false);
    if (!dialog.current.open) dialog.current.showModal();
  }

  function addItem(item, source) {
    setCart((items) => updateCart(items, item, 1));
    flyToCart(source, bag.current);
  }

  return (
    <>
      <a className="skip" href="#main">Đến nội dung</a>
      <header className="site-header" ref={header}>
        <div className="shell header-inner">
          <a className="brand" href="#dau-trang" aria-label="TocoTea trang chủ">Toco<span>Tea</span><i>✦</i></a>
          <nav aria-label="Điều hướng chính"><a href="#nguon-goc">Nguồn gốc</a><a href="#menu">Menu</a><a href="#tu-pha">Tự pha ly</a></nav>
          <button className="bag-button" ref={bag} onClick={openCart} aria-label={`Giỏ hàng, ${quantity} ly`}><BagIcon /><span>{quantity}</span></button>
        </div>
        <span className="scroll-progress" aria-hidden="true"><span className="scroll-progress-fill" /></span>
      </header>
      <main id="main" ref={page}><span className="top-anchor" id="dau-trang" />
        <Hero slides={heroSlides.map(({ drink, cutout, ...slide }, index) => ({
          ...slide, id: drink.id, image: <Cup drink={drink} hero={index === 0} cutout={cutout} />,
        }))}
          featured={[drinks[2], drinks[4]].map((item) => ({ ...item, formatted: formatPrice(item.price) }))}
          onFeaturedClick={() => {
            if (menuCategory !== "all" && menuCategory !== "milk") flushSync(() => setMenuCategory("all"));
          }} />
        <div className="ribbon" aria-hidden="true"><span>TRÀ XANH</span><b>✦</b><span>VẢI THIỀU</span><b>✦</b><span>HẠT SEN</span><b>✦</b><span>TRÂN CHÂU</span><b>✦</b><span>THẠCH TRÁI CÂY</span></div>
        <Origins />
        <section id="tu-pha" className="mix" data-flavor={drink.id} style={{ "--flavor": drink.color }}>
          <div className="shell mix-inner">
            <div className="mix-preview" ref={preview}>
              <span className="mix-halo" /><span className="preview-star" aria-hidden="true">✦</span>
              <span className="mix-garnish garnish-pearl" aria-hidden="true"><Image src={pearl} alt="" width={57} height={55} /></span>
              <span className="mix-garnish garnish-jelly" aria-hidden="true"><Image src={jelly} alt="" width={52} height={50} /></span>
              <div className="cup-scale" ref={cupScale}>
                {drinks.map((option, index) => <div key={option.id} className="mix-cup" data-active={index === flavor} aria-hidden={index !== flavor}><Cup drink={option} /></div>)}
                <div className="cup-toppings" aria-hidden="true">
                  {chosen.map((topping) => <Image key={topping.id} src={topping.image} alt="" width={22} height={22} />)}
                </div>
                {toppings.map((topping) => <div key={topping.id} className="topping-drop" data-drop={topping.id} aria-hidden="true">
                  {[0, 1, 2].map((piece) => <Image key={piece} src={topping.image} alt="" width={38} height={38} />)}
                </div>)}
              </div>
              <span className="preview-name" aria-live="polite">{drink.name} · Size {size.id}</span>
            </div>
            <div className="mix-controls">
              <span className="eyebrow"><span>✦</span> TỰ PHA LY</span>
              <h2>Pha theo <em>gu bạn.</em></h2>
              <fieldset>
                <legend>Chọn vị trà sữa</legend>
                <div className="options flavors">{drinks.map((option, index) =>
                  <button key={option.id} aria-pressed={flavor === index} onClick={() => setFlavor(index)}><i style={{ background: option.color }} />{option.name}</button>
                )}</div>
              </fieldset>
              <fieldset>
                <legend>Kích thước ly</legend>
                <div className="options">{sizes.map((option) =>
                  <button key={option.id} aria-pressed={size.id === option.id} onClick={() => setSize(option)}>
                    Size {option.id}{option.extra > 0 && <small>+{formatPrice(option.extra)}</small>}
                  </button>
                )}</div>
              </fieldset>
              <fieldset>
                <legend>Độ ngọt</legend>
                <div className="options">{[0, 30, 50, 70, 100].map((level) =>
                  <button key={level} aria-pressed={sweetness === level} onClick={() => setSweetness(level)}>{level}%</button>
                )}</div>
              </fieldset>
              <fieldset>
                <legend>Topping thêm <small>{formatPrice(toppingPrice)} / loại</small></legend>
                <div className="options">{toppings.map((topping) =>
                  <button key={topping.id} aria-pressed={extras.includes(topping.id)} onClick={() => toggleTopping(topping.id)}>
                    <Image src={topping.image} alt="" width={24} height={24} />{topping.name}
                  </button>
                )}</div>
              </fieldset>
              <button className="button dark mix-add" onClick={() => addItem(recipe, preview.current.querySelector(".mix-cup[data-active=true] .cup"))}>
                <BagIcon /> Thêm ly vào giỏ <strong>{formatPrice(recipe.price)}</strong>
              </button>
            </div>
          </div>
        </section>
        <DrinkMenu category={menuCategory} onCategoryChange={setMenuCategory} onAdd={addItem} />
      </main>
      <footer className="footer"><div className="shell footer-inner"><a className="brand" href="#dau-trang">Toco<span>Tea</span><i>✦</i></a><nav aria-label="Điều hướng cuối trang"><a href="#nguon-goc">Nguồn gốc</a><a href="#tu-pha">Tự pha ly</a><a href="#menu">Menu</a></nav><a href="#dau-trang">Về đầu trang ↑</a></div></footer>
      <dialog ref={dialog} className="cart" aria-labelledby="cart-heading" onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div className="cart-inner">
          <div className="cart-head"><h2 id="cart-heading">Giỏ hàng</h2><button className="close" onClick={() => dialog.current.close()} aria-label="Đóng giỏ hàng">×</button></div>
          {placed ? <p role="status">Đã xác nhận đơn thử. Đây là trải nghiệm mô phỏng.</p> :
            cart.length ? <>
              <ul className="cart-list">{cart.map((item) => (
                <li key={item.id}><div><strong>{item.name}</strong>{item.note && <small>{item.note}</small>}<small>{formatPrice(item.price)}</small></div><div className="stepper">
                  <button aria-label={`Giảm số lượng ${item.name}`} onClick={() => setCart((items) => updateCart(items, item, -1))}>−</button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button aria-label={`Tăng số lượng ${item.name}`} onClick={() => setCart((items) => updateCart(items, item, 1))}>+</button>
                </div></li>
              ))}</ul>
              <div className="cart-total"><span>Tổng cộng</span><strong>{formatPrice(totalCart(cart))}</strong></div>
              <button className="button dark" onClick={() => { setCart([]); setPlaced(true); }}>Xác nhận đơn thử</button>
            </> : <><p>Giỏ hàng đang trống.</p><a className="button dark" href="#menu" onClick={() => dialog.current.close()}>Xem menu</a></>}
        </div>
      </dialog>
    </>
  );
}
