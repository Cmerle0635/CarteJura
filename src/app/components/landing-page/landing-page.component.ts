import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ApiService } from '../../services/api.service';
import { ListURLInterface } from '../../interfaces/list_url';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [HeaderComponent, NgFor],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {

  onTheTop: boolean = true;
  lPage: boolean = true;
  urlPage = '';
  MainArticle: ListURLInterface = ({} as any) as ListURLInterface;
  OtherArticle: ListURLInterface[] = [({} as any) as ListURLInterface];

  constructor(private APIService: ApiService, private router: Router){};

  async ngOnInit(): Promise<void> {
    let AllURLInformation = await this.APIService.GetListInfoServiceURL(this.urlPage);
    this.MainArticle = AllURLInformation[0];
    this.OtherArticle = AllURLInformation.slice(1,3);
    
  }

  GoTOThisPage(info: ListURLInterface){
    this.router.navigateByUrl(`/${info.inurl}`);
  }

}
