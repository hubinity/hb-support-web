import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLogOut, lucideMenu } from '@ng-icons/lucide';

@Component({
  selector: 'app-mobile-shell',
  imports: [RouterOutlet, NgIcon],
  providers: [provideIcons({ lucideMenu, lucideLogOut })],
  template: `
    <div class="flex min-h-screen flex-col bg-background text-foreground">
      <header class="flex items-center justify-between bg-card px-4 py-3">
        <div class="flex items-center gap-2">
          <ng-icon name="lucideMenu" size="20" />
          <div>
            <p class="text-sm font-semibold">HelpDesk</p>
            <p class="text-xs text-muted-foreground">{{ subtitle() }}</p>
          </div>
        </div>
        <ng-icon name="lucideLogOut" size="20" class="text-muted-foreground" />
      </header>
      <main class="flex-1 overflow-auto p-4">
        <router-outlet />
      </main>
    </div>
  `,
})
export class MobileShell {
  readonly subtitle = input('');
}
