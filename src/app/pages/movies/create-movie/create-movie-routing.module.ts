import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {CreateMovieComponent} from "./create-movie.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: CreateMovieComponent }
    ])],
    exports: [RouterModule]
})
export class CreateMovieRoutingModule { }
