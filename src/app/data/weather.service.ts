import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  http = inject(HttpClient);
  apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
  apiKey= '5d61340a73138945ecb8a9edaf6af442';

  getWeather(city:string){
    const params = new HttpParams()
      .set('q', city)
      .set('appid', this.apiKey)
      .set('units', 'metric');

    return this.http.get(this.apiUrl, { params });
  }

}
