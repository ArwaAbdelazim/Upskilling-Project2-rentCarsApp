import { Component } from '@angular/core';
import { CarsDataService } from '../cars-data.service';

@Component({
  selector: 'app-all-cars',
  templateUrl: './all-cars.component.html',
  styleUrls: ['./all-cars.component.scss']
})
export class AllCarsComponent {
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
        console.log('Data fetched:', this.cars);
        this.cars = response.cars.map((car: any, index: any) => ({
          ...car,
          image: this.imagePaths[index % this.imagePaths.length]
        }));
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }
}
