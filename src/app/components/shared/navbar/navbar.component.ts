import { Component, EventEmitter, Output, HostListener, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  menuOpen = false;
  showDropdown = false;
  sideBarOpened = false;
  isMobile = false;

  @Output() SideStatus = new EventEmitter<boolean>();
  @ViewChild('dropdown', { static: false }) dropdownCheckbox!: ElementRef;

  constructor(
    public _AuthService: AuthService,
    private _Router: Router
  ) {}
    closeMenue(){

    if (this.dropdownCheckbox) {
      this.dropdownCheckbox.nativeElement.checked = false;
    }

  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkIfMobile();
  }

  checkIfMobile() {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  handleSideBar() {
    if (this._AuthService.isLoggedIn()) {
      if (this.isMobile) {
    
        this.showDropdown = !this.showDropdown;
      } else {
        this.sideBarOpened = !this.sideBarOpened;
        this.SideStatus.emit(this.sideBarOpened);
      }
    }
  }

  logout() {
    this._AuthService.logout();
    this.showDropdown = false;
    this.sideBarOpened = false;
    this.SideStatus.emit(false);
    this._Router.navigate(['homepage']);
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.menuOpen = false;
    }
  }

  
  ngOnInit(): void {
    this.checkIfMobile();
  }
}
