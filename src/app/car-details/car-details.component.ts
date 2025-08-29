import { Component } from '@angular/core';
import { CarsDataService } from '../cars-data.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-car-details',
  templateUrl: './car-details.component.html',
  styleUrls: ['./car-details.component.scss']
})
export class CarDetailsComponent {
  carId: any;
  car: any;

  constructor(private _CarsDataService: CarsDataService, private _ActivatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.carId = this._ActivatedRoute.snapshot.params['id'];
    console.log("ID", this.carId)
    this.getDataById(this.carId);
  }

  getDataById(id: number) {
    this._CarsDataService.getDataById(id).subscribe(
      (response) => {
        console.log('Data fetched:', response);
        this.car = response.Car;
      },
      (error) => {
        console.error('Error fetching data:', error);
      }
    );
  }

}
