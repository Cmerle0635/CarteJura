import {Component, OnInit} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import {AsyncPipe, NgIf} from '@angular/common';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { ApiService } from '../../services/api.service';
import { SetLayerService } from '../../services/set-layer.service';
import { ChartComponent } from "../chart/chart.component";

@Component({
  selector: 'app-info-os',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    AsyncPipe,
    NgIf,
    ChartComponent
],
  templateUrl: './info-os.component.html',
  styleUrl: './info-os.component.css'
})
export class InfoOsComponent {

  myControl = new FormControl('');
  options: string[] = [];
  optionsMap: Map<String, Number> = new Map();
  coorMap: Map<String, any> = new Map();
  filteredOptions: Observable<string[]>;
  chartReady$: Observable<Map<String, any>>;

  constructor(private APIService: ApiService, private LayerService: SetLayerService){}

  ngOnInit() {

    this.chartReady$ = this.APIService.infoReady$;
    
    let ListeVille = this.APIService.getVilleInterface();

    let ListeString: string[] = [];

    for (let element of ListeVille){
      ListeString.push(element.concat_name);
      this.optionsMap.set(element.concat_name, element.id_ville);
      this.coorMap.set(element.concat_name, [element.long, element.lat]);
    }

    this.options = ListeString;


    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }

  public async getVilleSelected(sValue: String){
    const idVille = this.optionsMap.get(sValue);
    const coors = this.coorMap.get(sValue)
    if (idVille){
      await this.APIService.GetVille(idVille);
      let map = this.LayerService.setZoom(coors, 0.2, 0.1);
    }
  }

}
