import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CarInsuranceFormService } from 'src/app/services/car-insurance-form.service';

@Component({
  selector: 'app-carinsurance',
  templateUrl: './carinsurance.component.html',
  styleUrls: ['./carinsurance.component.scss']
})
export class CarinsuranceComponent implements OnInit {
  years: number[] = [2024, 2025, 2026];
  engines: string[] = ['بنزين', 'كهرباء'];

  carBrands: any[] = [];
  carModels: any[] = [];

  isLoading = false;

  constructor(
    private carFormService: CarInsuranceFormService,
    private router: Router
  ) {}

  carForm: FormGroup = new FormGroup({
    brand: new FormControl('', Validators.required),
    model: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    year: new FormControl('', Validators.required),
    engine: new FormControl('', Validators.required),
    price: new FormControl('', Validators.required)
  });

  ngOnInit(): void {
    this.getCarBrands();

    this.carForm.get('brand')?.valueChanges.subscribe((brandId) => {
      this.onBrandChange(brandId);
    });
  }

  getCarBrands(): void {
    this.carFormService.getAllCarBrands().subscribe({
      next: (response: any) => {
        this.carBrands = response.data;
      },
      error: (err) => {
        console.error('Error fetching car brands:', err);
      }
    });
  }

  onBrandChange(brandId: string): void {
    if (brandId) {
      this.carFormService.getAllCarModels(brandId).subscribe({
        next: (response: any) => {
          this.carModels = response.data;
          this.carForm.get('model')?.reset();
        },
        error: (err) => {
          console.error('Error fetching car models:', err);
          this.carModels = [];
        }
      });
    } else {
      this.carModels = [];
      this.carForm.get('model')?.reset();
    }
  }

  navigateToDocuments(): void {
    if (this.carForm.invalid) {
      this.carForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const formData = this.carForm.value;
    this.carFormService.setField('brand', formData.brand);
    this.carFormService.setField('model', formData.model);
    this.carFormService.setField('category', formData.category);
    this.carFormService.setField('yearOfManufacture', formData.year);
    this.carFormService.setField('engineType', formData.engine);
    this.carFormService.setField('carPrice', formData.price);

    setTimeout(() => {
      this.isLoading = false;
      this.router.navigate(['/insuranceoffer'], {
        queryParams: {
          brand: formData.brand,
          model: formData.model,
          category: formData.category,
          yearOfManufacture: formData.year,
          engineType: formData.engine,
          carPrice: formData.price
        }
      });
    }, 1500);
  }
}
