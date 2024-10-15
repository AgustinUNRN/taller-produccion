import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-create-movie',
  standalone: true,
  imports: [],
  templateUrl: './create-movie.component.html',
  styleUrl: './create-movie.component.css'
})
export class CreateMovieComponent  implements OnInit{
  constructor() {
    console.log('entroacas')
  }

  ngOnInit(): void {
        throw new Error('Method not implemented.');
    }

}
