import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-std5',
  templateUrl: './std5.component.html',
  styleUrls: ['./std5.component.scss']
})
export class Std5Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

Onsubform(form:NgForm){
  console.log(form.value);
  
}

}
