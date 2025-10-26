import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import {SerieService} from '../serie.service';
import { dataSeries } from '../dataSeries';

@Component({
  selector: 'app-list-series',
  standalone: false,
  templateUrl: './list-series.html',
  styleUrl: './list-series.css'
})
export class ListSeries implements OnInit {
  series: Array<Serie> = [];
  //selectedSerie: Serie | null = null;
  //promedioTemporadas: number = 0;

  constructor(private serieService: SerieService) {}

  /*
  getListSeries(): Array<Serie> {
    return dataSeries;
  }
  */
 getListSeries() {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
    });
  }

  ngOnInit() {
    this.getListSeries();
  }

}
