import { Component, input } from '@angular/core';

@Component({
  selector: 'app-output-item',
  imports: [],
  templateUrl: './output-item.html',
  styleUrl: './output-item.css'
})
export class OutputItem {

  outputString = input('');
}
