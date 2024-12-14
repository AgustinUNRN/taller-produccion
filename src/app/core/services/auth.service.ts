import {KeycloakService} from "keycloak-angular";
import {Injectable} from "@angular/core";
import {KeycloakTokenParsed} from "keycloak-js";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  sidenavFiltersVisible: boolean = true;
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

  isRoleAdmin() {
    if (!this.isLogged()) {
      return false;
    }
    const role: string[] = this.getToken()['groups'];
    return role?.some((r) => {
      return r === ("videoclub-admin");
    });
  }


  getToken(): KeycloakTokenParsed {
    return <KeycloakTokenParsed>this.keycloak.getKeycloakInstance()?.idTokenParsed;
  }

  logout() {
    this.keycloak.logout().then();
  }

  getUserId() {
    return this.getToken()?.sub;
  }

  getName() {
    return this.getToken()[`given_name`];
  }
  getLastname() {
    return this.getToken()[`family_name`];
  }

  getEmail() {
    return this.getToken()[`email`];
  }

  getUsername() {
    return this.getToken()[`preferred_username`];
  }
}
