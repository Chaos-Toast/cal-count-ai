import { Injectable } from '@angular/core';
import { GemeniApi } from './gemeni-api';
@Injectable({
  providedIn: 'root'
})
export class CalCounterOrchestration {
  
  //status for pages
  status = "";
  fileSubmitted: any;
  outputList: any;

  constructor(private geminiApi : GemeniApi){
    this.status ="fileDrop";
  }

  fileDropped(event: Event, form: HTMLFormElement): File | undefined{
    

    //begin file upload
    const input = event.target as HTMLInputElement;
    console.log("input from the form:");
    console.log(input);

    if(input.files //check undefined first before we check if there are any files uploaded
      && input.files.length > 0){ //check if any files were uploaded
        console.log("These many files were uploaded: " + input.files.length);
        return input.files[0];
    }

    return undefined;
  }


  async calculateCalorieCount(event: Event, form: HTMLFormElement): Promise<boolean>{
    //start loading
    this.status = "loading"

    //get the selected file
    const selectedFile = this.fileDropped(event, form);
    
    if(!selectedFile){
      return false;
    }
    //get api response
    const response = await this.geminiApi.uploadFileToGemini(selectedFile);
    
    if(!response){
      return false;
    }
    //create the output list
    this.outputList = this.createOutputList(response);


    //stop loading
    this.status = "outputList"
    
    return true;

  }


  createOutputList(response: any): string[]{

    const responseArray = response.split("\n");
    let outputArray: string[] = [];
    let sizeLine: string = "Unknown";
    let totalCalories: string = "Unknown";

    responseArray.forEach((element: string, index: number) => {
      if(index==0){
        outputArray.push(element);
      } else {
        //this is how you do a regex in javaScript, you have to put it in / /, instead of ""
        if(element.search(/^\d/)>=0){
          outputArray.push(element);
        } else if(element.search(/^Total Estimated Calories/)>=0){
          outputArray.push(element);
        }
      }
    });

    return outputArray;
  }

  async startApiCall(file: File) : Promise<string>{

    return this.geminiApi.uploadFileToGemini(file);
  }
}
