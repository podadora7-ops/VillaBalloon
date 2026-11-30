import p1 from "@/assets/products/p1.asset.json";
import p1b from "@/assets/products/p1_1.asset.json";
import p2 from "@/assets/products/p2.asset.json";
import p2b from "@/assets/products/p2_1.asset.json";
import p3 from "@/assets/products/p3.asset.json";
import p4 from "@/assets/products/p4.asset.json";
import p5 from "@/assets/products/p5.asset.json";
import p6 from "@/assets/products/p6.asset.json";
import p7 from "@/assets/products/p7.asset.json";
import p8 from "@/assets/products/p8.asset.json";
import p9 from "@/assets/products/p9.asset.json";
import p9b from "@/assets/products/p9_1.asset.json";
import p10 from "@/assets/products/p10.asset.json";
import p11 from "@/assets/products/p11.asset.json";
import p11b from "@/assets/products/p11_1.asset.json";
import p12 from "@/assets/products/p12.asset.json";
import p12b from "@/assets/products/p12_1.asset.json";
import p13 from "@/assets/products/p13.asset.json";
import p14 from "@/assets/products/p14.asset.json";
import p14b from "@/assets/products/p14_1.asset.json";
import p15 from "@/assets/products/p15.asset.json";
import p15b from "@/assets/products/p15_1.asset.json";
import p16 from "@/assets/products/p16.asset.json";
import p17 from "@/assets/products/p17_1.asset.json";
import p18 from "@/assets/products/p18.asset.json";
import p18b from "@/assets/products/p18_1.asset.json";
import p19 from "@/assets/products/p19.asset.json";
import p19b from "@/assets/products/p19_1.asset.json";
import p20 from "@/assets/products/p20.asset.json";
import p20b from "@/assets/products/p20_1.asset.json";
import p21 from "@/assets/products/p21.asset.json";
import p22 from "@/assets/products/p22.asset.json";
import p23 from "@/assets/products/p23.asset.json";
import p24 from "@/assets/products/p24.asset.json";
import p25 from "@/assets/products/p25.asset.json";
import p26 from "@/assets/products/p26.asset.json";
import p27 from "@/assets/products/p27.asset.json";
import p28 from "@/assets/products/p28.asset.json";
import p28b from "@/assets/products/p28_1.asset.json";
import p29 from "@/assets/products/p29.asset.json";
import p30 from "@/assets/products/p30.asset.json";
import p31 from "@/assets/products/p31.asset.json";
import p31b from "@/assets/products/p31_1.asset.json";
import p32 from "@/assets/products/p32.asset.json";
import p33 from "@/assets/products/p33.asset.json";
import p34 from "@/assets/products/p34.asset.json";
import p35 from "@/assets/products/p35.asset.json";
import p36 from "@/assets/products/p36.asset.json";
import p36b from "@/assets/products/p36_1.asset.json";
import p37 from "@/assets/products/p37.asset.json";
import p38 from "@/assets/products/p38.asset.json";
import p39 from "@/assets/products/p39.asset.json";
import p40 from "@/assets/products/p40.asset.json";
import p41 from "@/assets/products/p41.asset.json";
import p42 from "@/assets/products/p42.asset.json";

export type Product = { id: string; name: string; category: string; price: number; level: string; images: string[]; kind: "paint" | "diamond" | "bag" | "brushes" };

const mk = (id: string, name: string, category: string, price: number, level: string, imgs: { url: string }[], kind: Product["kind"] = "paint"): Product => ({ id, name, category, price, level, images: imgs.map((i) => i.url), kind });

export const products: Product[] = [
  mk("playa-tropical", "Playa Tropical", "Paisajes", 39, "Principiante", [p1, p1b]),
  mk("faro-en-la-tormenta", "Faro en la Tormenta", "Paisajes", 39, "Intermedio", [p2, p2b]),
  mk("santorini-azul", "Santorini Azul", "Ciudades", 39, "Principiante", [p3]),
  mk("cupulas-de-oia", "Cúpulas de Oía", "Ciudades", 39, "Principiante", [p4]),
  mk("paraguas-rojo", "Paraguas Rojo", "Ciudades", 39, "Intermedio", [p5]),
  mk("paseo-de-otono", "Paseo de Otoño", "Paisajes", 39, "Principiante", [p6]),
  mk("amor-bajo-la-lluvia", "Amor bajo la Lluvia", "Romántico", 39, "Intermedio", [p7]),
  mk("banco-del-parque", "El Banco del Parque", "Romántico", 39, "Intermedio", [p8]),
  mk("arco-del-triunfo", "Arco del Triunfo de Noche", "Ciudades", 39, "Avanzado", [p9, p9b]),
  mk("big-ben-de-colores", "Big Ben de Colores", "Ciudades", 39, "Avanzado", [p10]),
  mk("torre-eiffel-en-flor", "Torre Eiffel en Flor", "Ciudades", 39, "Intermedio", [p11, p11b]),
  mk("calles-de-paris", "Calles de París", "Ciudades", 39, "Avanzado", [p12, p12b]),
  mk("costa-amalfitana", "Costa Amalfitana", "Paisajes", 39, "Intermedio", [p13]),
  mk("tranvia-al-atardecer", "Tranvía al Atardecer", "Ciudades", 39, "Intermedio", [p14, p14b]),
  mk("terraza-de-cafe", "Terraza de Café de Noche", "Clásicos", 39, "Intermedio", [p15, p15b]),
  mk("leones-enamorados", "Leones Enamorados", "Animales", 39, "Principiante", [p16]),
  mk("elefante-y-su-cria", "Elefante y su Cría", "Animales", 39, "Principiante", [p17]),
  mk("casa-voladora", "La Casa Voladora", "Cine", 39, "Intermedio", [p18b, p18]),
  mk("perro-de-colores", "Perro de Colores", "Animales", 39, "Intermedio", [p19, p19b]),
  mk("gato-de-colores", "Gato de Colores", "Animales", 39, "Intermedio", [p20, p20b]),
  mk("puente-de-otono", "Puente de Otoño", "Paisajes", 39, "Principiante", [p21]),
  mk("noche-sobre-el-rio", "Noche sobre el Río", "Paisajes", 39, "Intermedio", [p22]),
  mk("canales-de-amsterdam", "Canales de Ámsterdam", "Ciudades", 39, "Avanzado", [p23]),
  mk("globos-de-brooklyn", "Globos de Brooklyn", "Romántico", 39, "Intermedio", [p24]),
  mk("callejon-del-lago", "Callejón del Lago", "Ciudades", 39, "Intermedio", [p25]),
  mk("porche-de-montana", "Porche de Montaña", "Paisajes", 39, "Intermedio", [p26]),
  mk("atardecer-con-gaviotas", "Atardecer con Gaviotas", "Paisajes", 39, "Principiante", [p27]),
  mk("huevos-de-pascua", "Huevos de Pascua", "Tomatodos", 29, "Principiante", [p28, p28b], "diamond"),
  mk("escamas-de-sirena", "Escamas de Sirena", "Tomatodos", 29, "Principiante", [p29], "diamond"),
  mk("noche-estrellada", "Noche Estrellada", "Tomatodos", 29, "Intermedio", [p30], "diamond"),
  mk("conchas-de-verano", "Conchas de Verano", "Tomatodos", 29, "Principiante", [p31, p31b], "diamond"),
  mk("frutas-tropicales", "Frutas Tropicales", "Tomatodos", 29, "Principiante", [p32], "diamond"),
  mk("bulldog-de-colores", "Bulldog de Colores", "Tomatodos", 29, "Intermedio", [p33], "diamond"),
  mk("unicornio-arcoiris", "Unicornio Arcoíris", "Tomatodos", 29, "Principiante", [p34], "diamond"),
  mk("triangulos-de-colores", "Triángulos de Colores", "Tomatodos", 29, "Principiante", [p35], "diamond"),
  mk("rostro-de-colores", "Rostro de Colores", "Tomatodos", 29, "Intermedio", [p36, p36b], "diamond"),
  mk("arbol-verde", "Árbol Verde", "Bolsos", 25, "Principiante", [p37], "bag"),
  mk("buho-lila", "Búho Lila", "Bolsos", 25, "Intermedio", [p38], "bag"),
  mk("arbol-de-flores", "Árbol de Flores", "Bolsos", 25, "Principiante", [p39], "bag"),
  mk("tigre-mandala", "Tigre Mandala", "Bolsos", 25, "Intermedio", [p40], "bag"),
  mk("mujer-de-flores", "Mujer de Flores", "Bolsos", 25, "Intermedio", [p41], "bag"),
  mk("pinceles-profesionales", "Pinceles Profesionales", "Pinceles", 25, "Todos los niveles", [p42], "brushes"),
];

export const formatPrice = (n: number) => `S/ ${n.toFixed(2)}`;
