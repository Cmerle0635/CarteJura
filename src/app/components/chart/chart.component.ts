import { Component, Input } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ApexOptions } from 'ng-apexcharts';
import { GetInfoService } from '../../services/get-info.service';
import { ChartBuilderService, ChartOptions } from '../../services/chart-builder.service';
import { AsyncPipe, NgIf } from '@angular/common';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css'],
  imports: [NgApexchartsModule, NgIf, AsyncPipe],
  standalone: true
})
export class ChartComponent {
  chartOptions$: Observable<Partial<ChartOptions> | null>;

  constructor(private ChartBuilder: ChartBuilderService) {
    this.chartOptions$ = this.ChartBuilder.chartOptions$;
  }

  ngOnChanges() {
  }

}
