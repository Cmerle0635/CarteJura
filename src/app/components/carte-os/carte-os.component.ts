import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-carte-os',
  imports: [HeaderComponent],
  templateUrl: './carte-os.component.html',
  styleUrl: './carte-os.component.css',
  standalone: true
})
export class CarteOsComponent implements OnInit {

  onTheTop: boolean = true;
  lPage: boolean = false;

  onScrollOrResize() {

    if (window.scrollY > 0){
      this.onTheTop = false;
    } else {
      this.onTheTop = true;
    }
  }

  ngOnInit(): void {

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.onScrollOrResize();
      });

      window.addEventListener('resize', () => {
        this.onScrollOrResize();
      });
    
    }
  }

}
