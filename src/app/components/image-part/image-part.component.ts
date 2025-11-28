import { AfterContentInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { InfoURLInterface } from '../../interfaces/info_url';

@Component({
  selector: 'app-image-part',
  imports: [],
  templateUrl: './image-part.component.html',
  styleUrl: './image-part.component.css'
})
export class ImagePartComponent implements OnInit{

  outInfo: InfoURLInterface = ({} as any) as InfoURLInterface;

  constructor(private APIService: ApiService){}

  @Input()urlPage: string;

  async ngOnInit() {

    this.outInfo = await this.APIService.GetFullInfoURL(this.urlPage);

  }


}
