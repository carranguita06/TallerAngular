import { Injectable } from '@angular/core';
import { Serie } from '../serie';


@Injectable({
  providedIn: 'root'
})
export class ServiciosSeries {
   // Aqui van los servicios relacionados con las series:  crearlas, obtener y encontrar promedio 

   /*
  
  getSeries(): Serie[] {
    return this.series;
  } 

  getPromedioTemporadas(): number {
    const totalTemporadas = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    return totalTemporadas / this.series.length;
  }
    */

}
