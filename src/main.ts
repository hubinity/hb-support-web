import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => {
  console.error('Failed to bootstrap the application', err);
  document.body.innerHTML = `
    <div class="flex h-screen flex-col items-center justify-center gap-2 bg-background text-foreground">
      <h1 class="text-2xl font-semibold">Não foi possível conectar à autenticação</h1>
      <p class="text-muted-foreground">Tente novamente em alguns instantes. Se o problema persistir, contate o suporte técnico.</p>
    </div>
  `;
});
