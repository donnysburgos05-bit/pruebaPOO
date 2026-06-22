import { EmpresaLogistica } from "./EmpresaLogistica";
import { LogisticaTerrestre } from "./LogisticaTerrestre";
import { LogisticaMaritima } from "./LogisticaMaritima";
const logistica1: EmpresaLogistica = new LogisticaTerrestre();
const logistica2: EmpresaLogistica = new LogisticaMaritima();

console.log("=== Logística Terrestre ===");
logistica1.planificarEntrega();

console.log("=== Logística Marítima ===");
logistica2.planificarEntrega();