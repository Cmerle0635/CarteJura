import { NgFor, NgIf } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { ApiService } from '../../services/api.service';
import { ListURLInterface } from '../../interfaces/list_url';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgIf, NgFor, MatMenuModule, MatButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent implements AfterViewInit, OnChanges {

  @Input()boolhead: boolean;
  @Input()landingPage: boolean;
  @Input()urlPage: string;

  texteArticle: String = "Les autres articles";

  outAPIServiceURL: ListURLInterface[] = [];

  constructor(private APIService: ApiService, private router: Router) {
  }

  async ngAfterViewInit(): Promise<void> {

    this.outAPIServiceURL = await this.APIService.GetListInfoServiceURL(this.urlPage);

    if (this.landingPage){
      this.texteArticle = "Les Articles";
    }

    setTimeout(() => {
      if (/Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent)){
        let ElemID = document.getElementById("image");
        if (ElemID){
          ElemID.setAttribute("class", "mobile");
        }
      }
    }, 100); 
  }

  GoTOThisPage(info: ListURLInterface){
    this.router.navigateByUrl(`/${info.inurl}`);
  }

  GoToHome(){
    this.router.navigateByUrl('/');
  }

  ngOnChanges(changes: SimpleChanges) {
  }


}
