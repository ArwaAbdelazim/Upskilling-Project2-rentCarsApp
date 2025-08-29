import { Component } from '@angular/core';
import { CarsDataService } from '../cars-data.service';

@Component({
  selector: 'app-popular-rental-deals',
  templateUrl: './popular-rental-deals.component.html',
  styleUrls: ['./popular-rental-deals.component.scss']
})
export class PopularRentalDealsComponent {
  cars: any = [];
  imagePaths: string[] = [
    '../../assets/img/car-1.svg',
    '../../assets/img/car-2.svg',
    '../../assets/img/car-3.svg',
    '../../assets/img/car-4.svg'
  ];

  constructor(private _CarsDataService: CarsDataService) { }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this._CarsDataService.getData().subscribe(
      (response) => {
        this.cars = response.cars
          .map((car: any, index: number) => ({
            ...car,
            image: this.imagePaths[index % this.imagePaths.length]
          }))
          .slice(0, 4);
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }
}