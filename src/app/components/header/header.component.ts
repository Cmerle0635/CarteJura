import { NgIf } from '@angular/common';
import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
@Component({
  selector: 'app-header',
  imports: [NgIf, MatMenuModule, MatButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent implements AfterViewInit, OnChanges {

  @Input()boolhead: boolean;
  @Input()landingPage: boolean;

  texteArticle: String = "Les autres articles";

  constructor() {
    console.log('HEADER INIT');
  }

  ngAfterViewInit(): void {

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

  ngOnChanges(changes: SimpleChanges) {
    // changes.prop contains the old and the new value...
    console.log("Changes detected");
    console.log(changes)
  }


}
