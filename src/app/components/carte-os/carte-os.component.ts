import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ImagePartComponent } from '../image-part/image-part.component';
import { DialogMapComponent } from '../dialog-map/dialog-map.component';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from '../../services/api.service';
import { NewTableComponent } from "../new-table/new-table.component";
import { map, Observable, startWith } from 'rxjs';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-carte-os',
  imports: [HeaderComponent, ImagePartComponent, NewTableComponent, FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    AsyncPipe],
    
  templateUrl: './carte-os.component.html',
  styleUrl: './carte-os.component.css',
  standalone: true
})
export class CarteOsComponent implements OnInit {

  constructor(private dialogMap: MatDialog, private APIService: ApiService){}

  myControl = new FormControl('');
  onTheTop: boolean = true;
  lPage: boolean = false;
  urlPage: string = 'carte-os';
  TiersData: any[] = [];
  TiersFields: String[] = ['Tiers', 'Population (Nb Hab)', 'Superficie (Km²)']
  TiersFieldDict: string[] = ['tier', 'pop', 'sup']
  NoteData: any[] = [];
  NoteFields: String[] = ['Moyenne des Notes', 'Nombre de Villes Selon la Note', 'Nombre de Pays concernés']
  NoteFieldsDict: string[] = ['note', 'villes', 'pays']
  NotePaysData: any[] = [];
  NotePaysFields: String[] = ['Pays', 'Continent', 'Population (Nb Hab)', 'Note Population', 'Superficie (Km²)', 'Note Superficie', 'Note Finale', 'Nombre de Villes']
  NotePaysFieldsDict: string[] = ['pays', 'continent', 'pop', 'note_pop', 'sup', 'note_sup', 'note_finale', 'nb_villes']


  options: string[] = [];
  optionsMap: Map<String, Number> = new Map();
  filteredOptions: Observable<string[]>;


  onScrollOrResize() {

    if (window.scrollY > 0){
      this.onTheTop = false;
    } else {
      this.onTheTop = true;
    }
  }

  async openDialogMap() {
    await this.APIService.GetFullVille();
    let information = this.dialogMap.open(DialogMapComponent, {
      panelClass: 'custom-dialog',
      width: '95vw',
      height: '95vh',
      maxHeight: '100vh',
      maxWidth: '100vw',
      data: { id_map: 8, urlPage: this.urlPage}
    });
    information.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }

  async ngOnInit(): Promise<void> {

    this.TiersData = await this.APIService.GetTiersURL();
    this.NoteData = await this.APIService.GetNoteURL();
    this.NotePaysData = await this.APIService.GetNotePaysURL();
    await this.APIService.GetFullZone();
    let ListeZone = this.APIService.getZoneInterface();


    let ListeString: string[] = [];

    for (let element of ListeZone){
      console.log(element);
      ListeString.push(element.full);
      this.optionsMap.set(element.full, element.id_zone);
    }

    this.options = ListeString;

    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.onScrollOrResize();
      });

      window.addEventListener('resize', () => {
        this.onScrollOrResize();
      });
    
    }
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }

}
