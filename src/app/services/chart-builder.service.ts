import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  annotations: ApexAnnotations;
  colors: any;
  toolbar: any;
  labels?: string[]; 
  legend?: ApexLegend;
};


@Injectable({
  providedIn: 'root'
})

export class ChartBuilderService {

  constructor() {
  }

  private chartOptionsSubject = new BehaviorSubject<Partial<ChartOptions> | null>(null);
  chartOptions$ = this.chartOptionsSubject.asObservable();
  
  setChart(chartType: 'bar' | 'line' | 'pie', Data: Map<string, any>, Title: String){

    let CO;
  
    let TitleSplitted = Title.split(" ")
    let compteur = 0
    let index = 0
    let TitleNice = []
    for (let element of TitleSplitted){
      compteur += element.length + 1
      if (compteur > 30) {
        TitleNice.push(TitleSplitted.slice(0, index).join(' '))
        TitleNice.push(TitleSplitted.slice(index, TitleSplitted.length).join(' '))
        break
      }
      index += 1
    }
    
    
    const title = {
      text: this.formatTitle(Title).join('\n'),
      align: 'center' as const,
      style: {
        fontSize: '14px',
        fontWeight: 'normal',
        fontFamily: undefined,
        color: '#263238',
      },
    };

  
    let series;
    let label;
    if (!(Data.has("categories"))) {
      series = Array.from(Data.values());
      label = Array.from(Data.keys());
    } else {
      series  = []
      for (let key of Data.keys()){
        if (key.toString() !== "categories"){
          series.push({"name": key, "data":Data.get(key)})
        }
      }
    }	
    if (chartType == 'bar') {
      CO = {
        title: title,
        series: series,
        labels: label,	  
        chart: {
          type: chartType,
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          show: true,
          width: 2,
          colors: ["transparent"],
        },
        xaxis: {
          categories: Data.get("categories"),
          labels: {
            rotate: -45
          }
        },
        tooltip: {
        y: {
          // formatter: function (val: any) {
          //     return val.toString() + " km²";
          //   }
          }
        }
      }
    } else {
      CO = {
        title: title,
        series: series,
        labels: label,
        chart: {
          type: chartType,
        },
        legend: {
          formatter(value: any, opts: any): any {
            return [value, "km/h - ", (opts.w.globals.series[opts.seriesIndex]/100).toFixed(2), " km"];
          }
        }
      }
    }

    this.chartOptionsSubject.next(CO);
  }

  
private formatTitle(title: String): String[] {
  const words = title.split(' ');
  const lines: String[] = [];
  let currentLine = '';

  for (const word of words) {
    if ((currentLine + ' ' + word).trim().length <= 30) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}



}
