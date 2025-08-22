import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import {MatMenuModule} from '@angular/material/menu';
import {MatSelectModule} from '@angular/material/select';
import { DialogMapComponent } from './components/dialog-map/dialog-map.component';
import { MapComponent } from './components/map/map.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { PanelInfoComponent } from './components/panel-info/panel-info.component';
import { SetLayerService } from './services/set-layer.service';
import { DialogImageComponent } from './components/dialog-image/dialog-image.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ChartComponent } from 'ng-apexcharts';
import { HeaderComponent } from './components/header/header.component';
import { TableComponent } from './components/table/table.component';
import { CarteJuraComponent } from './components/carte-jura/carte-jura.component';
import { CommonModule } from '@angular/common';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { CarteOsComponent } from './components/carte-os/carte-os.component';

@NgModule({
  declarations: [
    AppComponent, 
    DialogMapComponent,
    DialogImageComponent, 
    PanelInfoComponent,
    MapComponent,
    CarouselComponent,
    ChartComponent,
    HeaderComponent,
    TableComponent,
    CarteJuraComponent,
    LandingPageComponent,
    CarteOsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatDialogModule,
    MatSelectModule,
    MatMenuModule,
    ReactiveFormsModule,
    CommonModule 
  ],
  providers: [SetLayerService],
  bootstrap: [
    AppComponent
  ]
})
export class AppModule {}
