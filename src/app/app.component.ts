import {Component, inject, OnInit} from '@angular/core';
import {WeatherService} from './data/weather.service';
import {NgForOf, TitleCasePipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NzOptionComponent, NzSelectComponent} from 'ng-zorro-antd/select';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TitleCasePipe,
    FormsModule,
    NgForOf,
    NzSelectComponent,
    NzOptionComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  weatherService = inject(WeatherService);

  weather:any;
  cities:string[]= ['Tashkent', 'London', 'Paris', 'New York', 'Tokyo', 'Moscow','Madrid', 'Los Angeles', 'Barcelona', 'Sydney'];
  selectedCity: string ='Tashkent';
  ngOnInit() {
    this.featchWeather();
  }
  featchWeather() {
    this.weatherService.getWeather(this.selectedCity).subscribe(data => {
      this.weather = data;
    })
  }
}
