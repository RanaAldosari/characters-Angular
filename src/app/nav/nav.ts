import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, HttpClientModule], 
  templateUrl: './nav.html',
  styleUrls: ['./nav.css']
})
export class Nav {

persons:any[]=[]
  constructor(private router: Router, private http: HttpClient) {

  this.http.get<any[]>('https://akabab.github.io/superhero-api/api/all.json').subscribe(data=>{
    this.persons=data
  })
  }

}
