import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environments';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-insurance-offers',
  templateUrl: './insurance-offers.component.html',
  styleUrls: ['./insurance-offers.component.scss']
})
export class InsuranceOffersComponent implements OnInit {
  CashedInputs: any = {};
  offers: any[] = [];  
  BaseUrl: string = environment.apiUrl;

  configGet = {
    headers: new HttpHeaders().set('ngrok-skip-browser-warning', 'true')
  };

  constructor(
    private _ActivatedRoute: ActivatedRoute,
    private router: Router,private _CarInsuranceFormService:CarInsuranceFormService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this._ActivatedRoute.queryParams.subscribe((data: any) => {
      this.CashedInputs = data;
      const carPrice = Number(data.carPrice) ;
      this.getOffersByCarPrice(carPrice);
    });
  }

 getOffersByCarPrice(price: number) {
  this._CarInsuranceFormService.getUserCarOffers(price).subscribe({
      next: (response) => {
        const rawOffers = response.data || {};
        
        this.offers = Object.entries(rawOffers).map(([key, value]) => ({
          name: key,
          price: value
        }));
      },
      error: (err) => {
        console.error('❌ فشل تحميل عروض التأمين:', err);
      }
    }); 
}

 RoutetoNextPage(selectedOffer: any) {
  const NewData = {
    ...this.CashedInputs,
    carOffer: selectedOffer.name,
    offerPrice: selectedOffer.price
  };

  this.router.navigate(['/personalinformatin'], { queryParams: NewData });
}

}
