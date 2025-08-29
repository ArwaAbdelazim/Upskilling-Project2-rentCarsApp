import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarsDataService {

  private apiUrl = 'https://myfakeapi.com/api/cars/';

  constructor(private http: HttpClient) { }
  getData(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  getDataById(id:number): Observable<any> {
    return this.http.get(`${this.apiUrl}${id}`);
  }
}
