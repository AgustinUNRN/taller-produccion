import {Component} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {PrimeNGConfig} from "primeng/api";
import {AuthService} from "./core/services/auth.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'taller-production-frontend';

  constructor(private config: PrimeNGConfig, private router: Router, private auth: AuthService) {
    this.config.ripple = true;
    if (this.auth.isRoleAdmin()) {
      this.router.navigate(['/pages/movies-admin/list']).then( );
    }
  }
}
