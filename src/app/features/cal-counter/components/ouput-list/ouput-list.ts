import { Component, input } from '@angular/core';
import { OutputItem } from "../output-item/output-item";

@Component({
  selector: 'app-ouput-list',
  imports: [OutputItem],
  templateUrl: './ouput-list.html',
  styleUrl: './ouput-list.css'
})
export class OuputList {

  outputArray = input<string[]>();
}
