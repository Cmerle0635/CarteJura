import { Component, Input, AfterContentInit } from '@angular/core';
import { SetLayerService } from '../../services/set-layer.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { InfoLayer } from '../../interfaces/info-layer';
import { NgFor, NgStyle, NgIf } from '@angular/common';
import { LegendInterface } from '../../interfaces/legend';
import { SVG } from '@svgdotjs/svg.js';
import { SetLegendService } from '../../services/set-legend.service';
@Component({
  selector: 'app-panel-info',
  imports: [MatSelectModule, ReactiveFormsModule, NgFor, NgStyle, NgIf],
  templateUrl: './panel-info.component.html',
  styleUrl: './panel-info.component.css'
})
export class PanelInfoComponent implements AfterContentInit {

  @Input() 
  info: number | undefined;

  selected = new FormControl('1');

  data: LegendInterface[] = [];

  FieldForFilter: InfoLayer[] = [];

  constructor(private LayerService: SetLayerService, private LegendService: SetLegendService){};

  ngAfterContentInit(){
    let TrueIndex = (this.info?? 1);
    TrueIndex -= 1;
    let data = this.LayerService.getLayerNames();
    this.selected.setValue(TrueIndex.toString());
    this.FieldForFilter = data;  
    this.data = this.LegendService.getLegend(TrueIndex.toString());
    this.setLegend();
  }

  getLayerSelected(evt: any){
    this.LayerService.changeLayers(evt);
    setTimeout(() =>{
      this.data = this.LegendService.getLegend(evt);
      this.setLegend();
    }, 500);
  }

  setLegend(){
    this.data.forEach((item) => {
      if (item.hasSVG){
        const observer = new MutationObserver(() => {
          const dataContainer = document.getElementById(`svg-container-${item.id}`);
          if (dataContainer) {
            observer.disconnect();
            const svgContainer = document.getElementById(`svg-container-${item.id}`);
            if (svgContainer){
              if (item.typeSVG == "Line"){
                let draw = SVG().addTo(svgContainer).size(35,35)
                draw.rect(30, 30).move(2, 2).fill('transparent').stroke({color: "black", width: 0.2})
                let line = draw.line(5, 17, 28, 17)
                line.stroke({ color: item.strokeSVG, width: item.widthSVG})
              } else if (item.typeSVG == "Polygon"){
                let draw = SVG().addTo(svgContainer).size(35,35);
                let rect = draw.rect(30, 30).move(2, 2);
                if (item.fillSVG){
                  rect.fill(item.fillSVG);
                } else {
                  rect.fill("transparent");
                }
                if (item.linedashSVG){
                  rect.stroke({color: item.strokeSVG, width: item.widthSVG, dasharray: item.linedashSVG})
                } else if (item.strokeSVG){
                  rect.stroke({color: item.strokeSVG, width: item.widthSVG});
                }
              }
            }
          }
        });
     
        observer.observe(document.body, { childList: true, subtree: true });
      }
    })
  }

}
