import {Component, OnInit, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import {ConfirmationService, MenuItem, MessageService} from "primeng/api";
import {MatSidenav, MatSidenavContainer} from "@angular/material/sidenav";
import {MenubarModule} from "primeng/menubar";
import {NgClass, NgIf, NgOptimizedImage} from "@angular/common";
import {Ripple} from "primeng/ripple";
import {BadgeModule} from "primeng/badge";
import {AvatarModule} from "primeng/avatar";
import {InputTextModule} from "primeng/inputtext";
import {SidenavFiltersComponent} from "../sidenav-filters/sidenav-filters.component";
import {MatTooltip} from "@angular/material/tooltip";
import {ToolbarModule} from "primeng/toolbar";
import {Button} from "primeng/button";
import {SplitButtonModule} from "primeng/splitbutton";
import {AuthService} from "../../../core/services/auth.service";
import {ListMoviesAdminComponent} from "../../../pages/movies/list-movies-admin/list-movies-admin.component";
import {MovieService} from "../../../core/services/movie.service";
import {FormsModule} from "@angular/forms";
import {InputGroupModule} from "primeng/inputgroup";
import {ToastModule} from "primeng/toast";
import {ShoppingCartService} from "../../../core/services/shopping-cart.service";

@Component({
  selector: 'app-rooting-browser-nav',
  templateUrl: './rooting-browser-nav.component.html',
  styleUrls: ['./rooting-browser-nav.component.css'],
  providers: [MessageService, ConfirmationService],
  imports: [
    MenubarModule,
    NgOptimizedImage,
    Ripple,
    BadgeModule,
    NgClass,
    NgIf,
    AvatarModule,
    InputTextModule,
    MatSidenavContainer,
    MatSidenav,
    SidenavFiltersComponent,
    MatTooltip,
    ToolbarModule,
    Button,
    SplitButtonModule,
    ListMoviesAdminComponent,
    FormsModule,
    InputGroupModule,
    ToastModule
  ],
  standalone: true
})

export class RootingBrowserNavComponent implements OnInit {
  public routes: MenuItem[] = [];
  title!: string;
  constructor(private router: Router,
              private movieService: MovieService,
              private messageService: MessageService,
              protected shoppingCartService: ShoppingCartService,
              protected authService: AuthService) {
  }

  ngOnInit(): void {
    this.routes = this.generateRoutes();
    this.addIndexToRoutes();
    if(this.authService.isLogged()){
      this.shoppingCartService.getAmountOfProductsInCart(this.authService.getUserId()).subscribe(res=>{
        this.shoppingCartService.amountOfProductsInCart = res;
      });
    }
  }

  private addIndexToRoutes() {
    this.routes.forEach((r, i) => {
      r.tabindex = i.toString()
    });
  }

  private generateRoutes(): MenuItem[] {
    return [
      {
        id: 'movies',
        routerLink: 'movies-admin/list',
        label: 'Peliculas',
        icon: 'pi pi-tag', separator: false,
      },
      {id: 'genders', routerLink: 'genres-admin/list', label: 'Generos', icon: 'pi pi-box', separator: false},
      {id: 'offer', routerLink: 'offers/list', label: 'Ofertas', icon: 'pi pi-dollar', separator: false},

    ];
  }

  login() {
    this.authService.login();
  }

  register() {
    this.authService.register();
  }

  logOut() {
    this.authService.logout();
  }

  findByTitle() {
    if(!this.title){
      this.messageService.add({severity:'warn', summary:'Ups, algo paso', detail:'Debe ingresar un titulo'});
      this.findByPage();
      return;
    }
    this.router.navigate(['/pages/home']).then();
    this.movieService.allByTitle(this.title).subscribe(res=>{
      if(res.length === 0){
        this.findByPage();
        this.messageService.add({severity:'warn', summary:'Ups, algo paso', detail:'No se encontraron resultados'});

        return;
      }
      this.movieService.movies = res;
    })
  }

  goBack(): void {
    this.router.navigate(['/pages/home']).then();
  }

  private findByPage() {
    this.movieService.page(0, 20).subscribe(res=>{
      this.movieService.movies = res.content;
      this.movieService.movies.forEach((r) => {
        //calculate a vote avg
        r.voteAvg = 5;
      });
    });
  }


  gotToCartDetail() {
    this.router.navigate(['/pages/shopping-cart/detail']).then();
  }

  cleanFilter() {
    this.title = '';
    this.findByPage();
  }

  goToHistorySale() {
      this.router.navigate(['/pages/sales/history']).then();
  }
}
