import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {KeycloakService} from "keycloak-angular";
import {UiService} from "../../../../services/ui.service";

@Component({
  template: '',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export abstract class CedarBase implements OnInit {

  protected router: Router;
  protected route: ActivatedRoute;
  protected keycloak : KeycloakService;
  protected uiService: UiService;

  protected constructor(
    router: Router,
    route: ActivatedRoute,
    keycloak: KeycloakService,
    uiService: UiService
  ) {
    this.router = router;
    this.route = route;
    this.keycloak = keycloak;
    this.uiService = uiService;
  }

  abstract ngOnInit(): void;
}
