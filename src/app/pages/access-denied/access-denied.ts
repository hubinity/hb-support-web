import { Component } from '@angular/core';

@Component({
  selector: 'app-access-denied',
  template: `
    <div
      class="flex h-screen flex-col items-center justify-center gap-2 bg-background text-foreground"
    >
      <h1 class="text-2xl font-semibold">Acesso negado</h1>
      <p class="text-muted-foreground">
        Sua conta não tem um perfil autorizado para acessar este sistema.
      </p>
    </div>
  `,
})
export class AccessDenied {}
