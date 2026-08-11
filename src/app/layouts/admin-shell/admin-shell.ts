import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLayoutDashboard, lucideTicket, lucideUsers, lucideWrench } from '@ng-icons/lucide';
import { HlmAvatar, HlmAvatarFallback } from '@spartan-ng/helm/avatar';

@Component({
  selector: 'app-admin-shell',
  imports: [RouterOutlet, NgIcon, HlmAvatar, HlmAvatarFallback],
  providers: [provideIcons({ lucideLayoutDashboard, lucideTicket, lucideUsers, lucideWrench })],
  template: `
    <div class="flex h-screen bg-background text-foreground">
      <aside class="flex w-[220px] flex-col justify-between bg-card p-4">
        <div>
          <div class="mb-6 flex items-center gap-2">
            <ng-icon name="lucideLayoutDashboard" size="24" class="text-primary" />
            <div>
              <p class="text-sm font-semibold">HelpDesk</p>
              <p class="text-xs text-muted-foreground">ADMIN</p>
            </div>
          </div>
          <ul class="flex flex-col gap-1 text-sm">
            <li class="flex items-center gap-2 rounded-md px-2 py-2">
              <ng-icon name="lucideTicket" size="18" />
              Chamados
            </li>
            <li class="flex items-center gap-2 rounded-md px-2 py-2">
              <ng-icon name="lucideUsers" size="18" />
              Clientes
            </li>
            <li class="flex items-center gap-2 rounded-md px-2 py-2">
              <ng-icon name="lucideWrench" size="18" />
              Técnicos
            </li>
          </ul>
        </div>
        <div class="flex items-center gap-2">
          <hlm-avatar>
            <span hlmAvatarFallback>UA</span>
          </hlm-avatar>
          <div class="text-xs">
            <p class="font-medium">Usuário Adm</p>
          </div>
        </div>
      </aside>
      <main class="flex-1 overflow-auto p-6">
        <router-outlet />
      </main>
    </div>
  `,
})
export class AdminShell {}
