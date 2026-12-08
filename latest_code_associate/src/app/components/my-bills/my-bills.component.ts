import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-bills',
  templateUrl: './my-bills.component.html',
  styleUrls: ['./my-bills.component.css']
})
export class MyBillsComponent implements OnInit {
openMenu: string | null = null;
  constructor() { }

  ngOnInit(): void {

    
  }


  toggleMenu(menu: string) {
  this.openMenu = this.openMenu === menu ? null : menu;
}

}
