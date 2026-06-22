import { ITransporte } from "./ITransporte";
import { Camion } from "./Camion";
import { EmpresaLogistica } from "./EmpresaLogistica";

export class LogisticaTerrestre extends EmpresaLogistica {
    crearTransporte(): ITransporte {
        return new Camion();
    }
}