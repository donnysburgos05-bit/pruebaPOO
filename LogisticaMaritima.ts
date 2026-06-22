import { ITransporte } from "./ITransporte";
import { Barco } from "./Barco";
import { EmpresaLogistica } from "./EmpresaLogistica";

export class LogisticaMaritima extends EmpresaLogistica {
    crearTransporte(): ITransporte {
        return new Barco();
    }
}