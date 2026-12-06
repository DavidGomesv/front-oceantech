import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    @if (!isStandalonePage()) {
      <app-header></app-header>
    }
    <main [class.with-layout]="!isStandalonePage()">
      <router-outlet></router-outlet>
    </main>
    @if (!isStandalonePage()) {
      <app-footer></app-footer>
    }
  `,
  styles: [`
    main.with-layout {
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  title = 'OCEANTECH Service & Engineering';

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /** Páginas com `data: { standalone: true }` (ex.: /links) são exibidas sem header/footer. */
  isStandalonePage = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => {
        let r = this.route;
        while (r.firstChild) r = r.firstChild;
        return !!r.snapshot.data['standalone'];
      })
    ),
    { initialValue: false }
  );
}
