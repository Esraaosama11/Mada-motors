import { Component, OnInit } from '@angular/core';
import * as Aos from 'aos';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  opened = false;
  loader: boolean = true;

  constructor() {
    Aos.init();
  }

  ngOnInit(): void {
    Aos.init();
  }

  handleSideBar(status: boolean) {
    this.opened = status;
  }
}
