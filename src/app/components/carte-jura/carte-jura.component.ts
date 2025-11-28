import { ChangeDetectorRef, Component, ElementRef, HostListener, Inject, OnInit, PLATFORM_ID, ViewChild, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogMapComponent } from '../dialog-map/dialog-map.component';
import { DialogImageComponent } from '..//dialog-image/dialog-image.component';
import { SetLayerService } from '../../services/set-layer.service';
import { CarouselComponent } from '../carousel/carousel.component';
import { ChartComponent } from '../chart/chart.component'
import { GetInfoService } from '../../services/get-info.service';
import { RoutesInfoInterface } from '../../interfaces/routes';
import { isPlatformBrowser, NgIf } from '@angular/common';
import { HeaderComponent } from '..//header/header.component';
import { TableComponent } from '..//table/table.component';
import { firstValueFrom } from 'rxjs';
import {CommonModule} from '@angular/common';
import { ImagePartComponent } from '../image-part/image-part.component';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-carte-jura',
  imports: [ ImagePartComponent, CarouselComponent, ChartComponent, NgIf, HeaderComponent, TableComponent, CommonModule ],
  templateUrl: './carte-jura.component.html',
  styleUrl: './carte-jura.component.css',
  standalone: true
})
export class CarteJuraComponent  implements OnInit, AfterViewInit {

  constructor(
    private dialogImage: MatDialog,
    private dialogMap: MatDialog, 
    private LayerService: SetLayerService, 
    private GIService: GetInfoService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdRef: ChangeDetectorRef,
  ){
  }

  MaxID = 1;
  data: any;
  mobile: boolean = true;
  RoutesInfo: RoutesInfoInterface = {} as RoutesInfoInterface;
  onTheTop: boolean = true;
  lPage: boolean = false;
  urlPage: string = 'carte-jura';

  @ViewChild('element1') element1!: ElementRef;
  @ViewChild('element2') element2!: ElementRef;
  @ViewChild('element3') element3!: ElementRef;
  @ViewChild('element4') element4!: ElementRef;

  dataLoaded: boolean = false;

  images_carousel1 = [
    'assets/cartes/carte_pointeau.jpg',
    'assets/cartes/cartes_routes.jpg'
  ];
  images_carousel2 = [
    'assets/cartes/carte_temps.jpg',
    'assets/cartes/carte_occ.jpg',
    'assets/cartes/carte_temps_distance.jpg',
    'assets/cartes/carte_voronoi_points.jpg'
  ];


  onScrollOrResize() {

    if (window.scrollY > 0){
      this.onTheTop = false;
    } else {
      this.onTheTop = true;
    }
    
    let Liste = [this.element1.nativeElement, this.element2.nativeElement, this.element3.nativeElement, this.element4.nativeElement];
    
    Liste.forEach((elem) => { // Fonction fléchée pour garder "this"
      let Visible = this.isElementVisible(elem);
      if (Visible) {
        this.MaxID = elem.getAttribute("id");
      }
    });
  }

  isElementVisible(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  openDialogMapForHeatMap(){
    this.MaxID = 8;
    this.openDialogMap();
  }

  openDialogMap() {
    this.dialogMap.open(DialogMapComponent, {
      panelClass: 'custom-dialog',
      width: '95vw',
      height: '95vh',
      maxHeight: '100vh',
      maxWidth: '100vw',
      data: { id_map: this.MaxID, urlPage: this.urlPage}
    });
  }

  openDialogImage(evt: any) {
    if (!/Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent)){
      this.dialogImage.open(DialogImageComponent, {
        panelClass: 'custom-dialog',
        maxHeight: '100vh',
        maxWidth: '100vw',
        data: { source_image: evt.srcElement.currentSrc}
      });
    }
  }

  detectDeviceAndApplyClass() {
    if (/Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent)){
      this.mobile = false;
      let ListeID = ["container", "content", "summary", "title"]
      ListeID.forEach((ID) => {
        let ElemID = document.getElementById(ID);
        if (ElemID){
          ElemID.setAttribute("class", "mobile");
        }
      })
      let button = document.getElementById("BtnCarte")
      if (button){
        button.setAttribute("class", "btn_mobile");
      }
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.detectDeviceAndApplyClass();
    }, 100); 
  }

  async ngOnInit() {

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.onScrollOrResize();
      });

      window.addEventListener('resize', () => {
        this.onScrollOrResize();
      });
    }

    if (isPlatformBrowser(this.platformId)) {
  
      try {
        await this.LayerService.setLayerJSON();
        this.RoutesInfo = await this.GIService.getRouteData();
        this.data = await firstValueFrom(this.GIService.ReadCSV());
        this.dataLoaded = true;
        this.cdRef.detectChanges(); // Force l'actualisation du DOM
      } catch (error) {
        console.log("Erreur lors du chargement des données :", error);
      }
    }

  }


}
