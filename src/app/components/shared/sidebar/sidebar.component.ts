import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit{
  permissions:any[]=[];

  constructor(public _AuthService:AuthService, public _Router:Router){
    if(localStorage.getItem("token")){
      this.permissions = JSON.parse(window.atob(JSON.stringify(localStorage.getItem("token"))?.split('.')[1])).permission
    }else{this.permissions = [];}
}
  redirectTo(uri: string) {
    this._Router.navigateByUrl('/', { skipLocationChange: true }).then(() =>
    this._Router.navigate([uri]));
 }
 Customers(id:any){
  if(id == null){
    this.redirectTo("AllCustomers/")
  }
  this.redirectTo("AllCustomers/"+id)
 }
  ngOnInit(): void {
    
  }
}
