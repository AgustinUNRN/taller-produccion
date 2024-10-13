import {Component, ViewChild} from '@angular/core';
import {AvatarModule} from "primeng/avatar";
import {Button} from "primeng/button";
import {Ripple} from "primeng/ripple";
import {StyleClassModule} from "primeng/styleclass";
import {Sidebar, SidebarModule} from "primeng/sidebar";

@Component({
  selector: 'app-sidenav-filters',
  standalone: true,
  imports: [
    AvatarModule,
    Button,
    Ripple,
    StyleClassModule,
    SidebarModule
  ],
  templateUrl: './sidenav-filters.component.html',
  styleUrl: './sidenav-filters.component.css'
})
export class SidenavFiltersComponent {
  sidebarVisible: boolean = false;
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  closeCallback(e: MouseEvent) {
    this.sidebarRef.close(e);

  }
}
