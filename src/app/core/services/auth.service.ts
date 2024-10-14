import {KeycloakService} from "keycloak-angular";
import {Injectable} from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private keycloak: KeycloakService) {
  }


  isLogged() {
    return this.keycloak.isLoggedIn();
  }

  login() {
    this.keycloak.login().then();
  }

  register() {
    this.keycloak.register().then();
  }
}
