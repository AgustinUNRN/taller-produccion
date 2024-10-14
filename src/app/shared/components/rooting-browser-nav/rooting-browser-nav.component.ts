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
    SplitButtonModule
  ],
  standalone: true
})

export class RootingBrowserNavComponent implements OnInit {
  public routes: MenuItem[] = [];
  constructor(private router: Router,
              protected authService: AuthService) {
  }
  ngOnInit(): void {
    this.routes = this.generateRoutes();
    this.addIndexToRoutes();
  }
  private addIndexToRoutes() {
    this.routes.forEach((r, i)=>{r.tabindex = i.toString()});
  }

  private generateRoutes(): MenuItem[] {
    return [
      /*{id: 'sales',
        routerLink: 'sales/list',
        label: 'Ventass',
        icon: 'pi pi-tag', separator: false,
      },
      {id: 'providers', routerLink: 'providers/list', label: 'Proveedores', icon: 'pi pi-box', separator: false},
      {id: 'endorsements', routerLink: 'endorsements/list', label: 'Fiados', icon: 'pi pi-dollar', separator: false},
*/
    ];
  }

  login() {
    this.authService.login();
  }

  register() {
    this.authService.register();
  }
}
