import { Injectable } from '@angular/core';
import { SafeAssetService } from './safe-asset.service';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { InfoURLInterface } from '../interfaces/info_url';
import { ListURLInterface } from '../interfaces/list_url';
import { VilleListInterface } from '../interfaces/ville_list';
import { VilleDetailInterface } from '../interfaces/ville_detail';
import { TiersInterface } from '../interfaces/tiers';
import VectorSource from 'ol/source/Vector';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import Vector from 'ol/layer/Vector';
import VectorLayer from 'ol/layer/Vector';
import { ChartBuilderService } from './chart-builder.service';
import { NoteInterface } from '../interfaces/note';
import { NotePaysInterface } from '../interfaces/note_pays';
import { ZoneListInterface } from '../interfaces/zone_list';

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  API_URL = '/api';

  API_VILLE = this.API_URL + '/ville/';

  API_LISTE_URL = this.API_URL + '/url';

  API_TIERS = this.API_URL + '/tiers';

  API_NOTE = this.API_URL + '/note';

  API_NOTE_PAYS = this.API_URL + '/note_pays';

  API_ZONE = this.API_URL + '/zone';

  VilleInterface: VilleListInterface[];

  ZoneInterface: ZoneListInterface[];

  VilleDetailInterface: VilleDetailInterface;

  VilleCount: Number;

  ZoneCount: Number;
  
  private infoReadySubject = new BehaviorSubject<Map<String, any>>(new Map());
  infoReady$ = this.infoReadySubject.asObservable();

  constructor(private AssetService: SafeAssetService, private ChartBuilder: ChartBuilderService) {}

  public getVilleInterface(): VilleListInterface[]{
    return this.VilleInterface;
  }

  public getZoneInterface(): ZoneListInterface[]{
    return this.ZoneInterface;
  }

  public async GetNotePaysURL(): Promise<NotePaysInterface[]>{

    const observable = this.AssetService.loadJSON<string>(this.API_NOTE_PAYS);
    const data = await firstValueFrom(observable);
    let outdata: NotePaysInterface[] = [];
    if (data){
       outdata =this.parseNotePaysURL(data);
    }
    return outdata;
  }

  public async GetNoteURL(): Promise<NoteInterface[]>{

    const observable = this.AssetService.loadJSON<string>(this.API_NOTE);
    const data = await firstValueFrom(observable);
    let outdata: NoteInterface[] = [];
    if (data){
       outdata =this.parseNoteURL(data);
    }
    return outdata;
  }

  public async GetTiersURL(): Promise<TiersInterface[]>{

    const observable = this.AssetService.loadJSON<string>(this.API_TIERS);
    const data = await firstValueFrom(observable);
    let outdata: TiersInterface[] = [];
    if (data){
       outdata =this.parseTiersURL(data);
    }
    return outdata;
  }

  public async GetFullInfoURL(inURL: string): Promise<InfoURLInterface>{

    const observable = this.AssetService.loadJSON<string>(`${this.API_LISTE_URL}/?inurl=${inURL}`);
    const data = await firstValueFrom(observable);
    let outdata: InfoURLInterface = ({} as any) as InfoURLInterface;
    if (data){
      outdata =this.parseJSONURL(data);
    }
    return outdata;

  }

  public async GetListInfoServiceURL(inURL: string): Promise<ListURLInterface[]>{
    let URL_to_API = '';
    if (inURL){
      URL_to_API = `${this.API_LISTE_URL}/?noturl=${inURL}`
    } else {
      URL_to_API = this.API_LISTE_URL
    }
    let outdata: ListURLInterface[] = [];
    const observable = this.AssetService.loadJSON<string>(URL_to_API);
    const data = await firstValueFrom(observable);
    if (data){
      this.parseListJSONURL(data, outdata);
    }
    return outdata;
  }

  public async GetVille(id: Number): Promise<void>{
    let data: string | null;
    const observable = this.AssetService.loadJSON<string>(`${this.API_VILLE}${id.toString()}`);

    data = await firstValueFrom(observable);
    if (data){
      let outdata  =this.parseVilleDetail(data);
      let inMapInfo = new Map();
      inMapInfo.set('boolean', true);
      inMapInfo.set('pays', outdata.pays);
      inMapInfo.set('ville', outdata.ville);
      inMapInfo.set('pop', outdata.pop);
      this.infoReadySubject.next(inMapInfo);
    }
  }

  public async GetFullZone(inVilleList?: ZoneListInterface[], inURL?: string) {
    let data: string | null;
    let AllZone: ZoneListInterface[];

    if (inURL && inVilleList){
      const observable = this.AssetService.loadJSON<string>(inURL);
      AllZone = inVilleList;
      data = await firstValueFrom(observable);
    } else {
      const observable = this.AssetService.loadJSON<string>(this.API_ZONE);
      AllZone =  [];
      this.ZoneCount = 0;
      data = await firstValueFrom(observable);
    }
    if (data){
      let newJSON = JSON.parse(JSON.stringify(data));
      for (let subData of newJSON.results){
        let out: ZoneListInterface = {
          id_zone: subData.id_zone,
          full: subData.full
        }
        AllZone?.push(out);
      }
      let TotCount = newJSON.count;
      this.ZoneCount += newJSON.elements_per_page;
      console.log(TotCount, this.ZoneCount)
      while(this.ZoneCount <= TotCount){
        this.ZoneCount += newJSON.elements_per_page;
        await this.GetFullZone(AllZone, "/api" + newJSON.links.next.split("/api")[1]);
      }
      this.ZoneInterface = AllZone;
    }
  }

  public async GetFullVille(inVilleList?: VilleListInterface[], inURL?: string) {
    let data: string | null;
    let AllVille: VilleListInterface[];

    if (inURL && inVilleList){
      const observable = this.AssetService.loadJSON<string>(inURL);
      AllVille = inVilleList;
      data = await firstValueFrom(observable);
    } else {
      const observable = this.AssetService.loadJSON<string>(this.API_VILLE);
      AllVille =  [];
      this.VilleCount = 0;
      data = await firstValueFrom(observable);
    }
    if (data){
      let newJSON = JSON.parse(JSON.stringify(data));
      for (let subData of newJSON.results){
        let out: VilleListInterface = {
          id_ville: subData.id_ville,
          lat: subData.lat,
          long: subData.long,
          concat_name: subData.fullville
        }
        AllVille?.push(out);
      }
      let TotCount = newJSON.count;
      this.VilleCount += newJSON.elements_per_page;
      while(this.VilleCount <= TotCount){
        this.VilleCount += newJSON.elements_per_page;
        await this.GetFullVille(AllVille, "/api" + newJSON.links.next.split("/api")[1]);
      }
      this.VilleInterface = AllVille;
    }
  }

  public BuildAllVille(): VectorLayer{

    const vectorSource = new VectorSource({
    });

    let AllVille = this.VilleInterface;

    for (let Ville of AllVille){
      let VilleFeature = new Feature({
        geometry: new Point([parseFloat(Ville.long), parseFloat(Ville.lat)]),
        id: Ville.id_ville,
        lat: Ville.lat,
        long:Ville.long
      })
      vectorSource.addFeature(VilleFeature);
    }

    var vectorLayer = new Vector({
      source: vectorSource,
      className: 'AllVilleLayer'
    });

    return vectorLayer;
  }

  public parseVilleDetail(inJSON: string): VilleDetailInterface {
    const outJSON = JSON.parse(JSON.stringify(inJSON));
    let DictOcc2003 = new Map();
    let DictOcc2023 = new Map();
    let RangeList = Array.from('0123456789')
    for (let value of RangeList){
      const key = `occ_${value}`
      DictOcc2003.set(key, outJSON.occ2003[0][key]);
      DictOcc2023.set(key, outJSON.occ2023[0][key]);
    }

    let ListOcc2003 = Array.from(DictOcc2003.values());
    let ListOcc2023 = Array.from(DictOcc2023.values());
    let ListOcc = Array.from(DictOcc2023.keys());

    let MapForChart = new Map();

    MapForChart.set("2003", ListOcc2003);
    MapForChart.set("2023", ListOcc2023 );
    MapForChart.set("categories", ListOcc);

    this.ChartBuilder.setChart("bar", MapForChart, `Evolution de l'Occupation du sol de la ville de ${outJSON.ville}`)

    let out: VilleDetailInterface = {
      ville: outJSON.ville,
      pays: outJSON.pays,
      pop: outJSON.pop,
      occ2003: DictOcc2003,
      occ2023: DictOcc2023
    }
    
    return out;
  }

  public parseJSONURL(inJSON: string): InfoURLInterface {
    const outJSON = JSON.parse(JSON.stringify(inJSON))[0];
    let out: InfoURLInterface = {
      date: outJSON.date.split("T")[0],
      title: outJSON.title,
      imageurl: outJSON.imageurl,
      inurl: outJSON.imageurl,
      legend: outJSON.legend,
      legendurl: outJSON.legendurl,
      peopname: outJSON.peopname,
      peopurl: outJSON.peopurl,
      texte: outJSON.texte
    }
    return out
  }

  public parseTiersURL(inJSON: string): TiersInterface[]{
    let out: TiersInterface[] = [];
    const outJSON = JSON.parse(JSON.stringify(inJSON));
    for (let data of outJSON){
      console.log(data);
      const new_Out: TiersInterface = {
        tier: data.tier,
        pop: data.pop,
        sup: data.sup
      }
      out.push(new_Out)
    }
    return out;
  }

  public parseNotePaysURL(inJSON: string): NotePaysInterface[]{
    let out: NotePaysInterface[] = [];
    const outJSON = JSON.parse(JSON.stringify(inJSON));
    for (let data of outJSON){
      console.log(data);
      const new_Out: NotePaysInterface = {
        pays: data.pays,
        continent:data.continent,
        pop: data.pop,
        note_pop: data.note_pop,
        sup: data.sup,
        note_sup: data.note_sup,
        note_finale: data.note_finale,
        nb_villes: data.nb_villes
      }
      out.push(new_Out)
    }
    return out;
  }

  public parseNoteURL(inJSON: string): NoteInterface[]{
    let out: NoteInterface[] = [];
    const outJSON = JSON.parse(JSON.stringify(inJSON));
    for (let data of outJSON){
      console.log(data);
      const new_Out: NoteInterface = {
        note: data.note,
        villes: data.villes,
        pays: data.pays
      }
      out.push(new_Out)
    }
    return out;
  }

  public parseListJSONURL(inJSON: string, out: ListURLInterface[]): ListURLInterface[] {
    const outJSON = JSON.parse(JSON.stringify(inJSON));
    for (let data of outJSON){
      console.log(data);
      const new_Out: ListURLInterface = {
        date: data.date.split("T")[0],
        title: data.title,
        imageurl: data.imageurl,
        inurl: data.inurl
      }
      out.push(new_Out)
    }
    return out;
  } 

}
