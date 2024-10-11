import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {ListMoviesComponent} from "./list-movies.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: ListMoviesComponent }
    ])],
    exports: [RouterModule]
})
export class ProductListRoutingModule { }
