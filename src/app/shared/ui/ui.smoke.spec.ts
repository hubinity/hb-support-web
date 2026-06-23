import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmBadge } from '@spartan-ng/helm/badge';
import { HlmAvatar, HlmAvatarFallback } from '@spartan-ng/helm/avatar';

@Component({
  imports: [HlmButton, HlmBadge, HlmAvatar, HlmAvatarFallback],
  template: `
    <button hlmBtn>Save</button>
    <span hlmBadge>Aberto</span>
    <hlm-avatar><span hlmAvatarFallback>AC</span></hlm-avatar>
  `,
})
class UiSmokeHost {}

describe('spartan-ng ui components', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [UiSmokeHost] }).compileComponents();
  });

  it('renders a styled button, badge, and avatar', () => {
    const fixture = TestBed.createComponent(UiSmokeHost);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const button = el.querySelector('button');
    expect(button?.className).toContain('bg-primary');

    const badge = el.querySelector('hlm-badge, span[hlmbadge]');
    expect(badge).toBeTruthy();

    const avatar = el.querySelector('hlm-avatar');
    expect(avatar).toBeTruthy();
  });
});
