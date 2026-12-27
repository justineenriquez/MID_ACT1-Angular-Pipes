import { Component } from '@angular/core';
import {
  AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, I18nPluralPipe, I18nSelectPipe,
  JsonPipe, KeyValuePipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe,
  UpperCasePipe
} from '@angular/common';
import { Observable, interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
  imports: [AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, I18nPluralPipe, I18nSelectPipe, 
    JsonPipe, KeyValuePipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})
export class PipesDemo {
  presentDate = new Date();

  // Act 4 - interval(1000) emits 0,1,2… every second; map() turns each tick into the current time
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));
  
  // Act 5
  price = 20000;
  
  // Act 6
  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];
  
  // Act 7
  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;

  // Act 8
  passingRate = 0.8765;
  student = { name: 'justine paul enriquez', course: 'BSIT', year: 3 }; // for key value too

  // Addtional 3
  // I18n plural pipe
  itemMap: { [key: string]: string } = { '=0': 'No items', '=1': '1 item', other: '# items' };
  // I18n select pipe
  pronounMap: { [key: string]: string } = { male: 'he', female: 'she', other: 'they' };
}