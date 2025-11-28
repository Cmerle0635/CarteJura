import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MapComponent } from '../map/map.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog'; // ✅ IMPORT DIRECTEMENT
import { PanelInfoComponent } from '../panel-info/panel-info.component';
import { NgIf } from '@angular/common';
import { InfoOsComponent } from "../info-os/info-os.component";

@Component({
  selector: 'app-dialog-map',
  imports: [MapComponent, MatDialogModule, PanelInfoComponent, NgIf, InfoOsComponent],
  templateUrl: './dialog-map.component.html',
  styleUrl: './dialog-map.component.css',
  standalone: true,
})
export class DialogMapComponent implements AfterViewInit, OnDestroy {
  @ViewChild(MapComponent) mapComponent!: MapComponent;// 🔥 Récupère MapComponent

  constructor(
    @Inject (MAT_DIALOG_DATA) public data: {id_map: number, urlPage: string},
    public dialogRef: MatDialogRef<DialogMapComponent>
   ) {
     this.info = data.id_map;
     this.urlPage = data.urlPage;
   }

   public info: number = 0;
   public urlPage: string = "";

  ngAfterViewInit(): void {
    this.dialogRef.afterOpened().subscribe(() => {
      let Legend = document.getElementById("legend");
      let Logo = document.getElementById("fermer_logo");
      if (/Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent)){
        if(Legend){
          Legend.className += '_mob';
        }
        if(Logo){
          Logo.className += '_mob';
        }
      }
      this.mapComponent.initMap(this.info, this.urlPage)
    });
  }

  closeDialog(evt: Event){
    this.dialogRef.close();
  }

  ngOnDestroy(): void {
    console.log(this.urlPage);
    
  }
}
