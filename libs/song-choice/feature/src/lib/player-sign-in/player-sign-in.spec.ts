import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PlayerAccountService, provideEmailRegistration } from '@soundboard/players/data-access';
import { PlayerSignIn } from './player-sign-in';

async function render(isEmailRegistrationEnabled: boolean): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideEmailRegistration(isEmailRegistrationEnabled),
      { provide: PlayerAccountService, useValue: {} },
    ],
  });
  const fixture = TestBed.createComponent(PlayerSignIn);
  await fixture.whenStable();

  return fixture.nativeElement as HTMLElement;
}

describe('PlayerSignIn', () => {
  it('offers sign-in by email code when email registration is on', async () => {
    const page = await render(true);

    expect(page.querySelector('app-email-code-form')).not.toBeNull();
  });

  it('only points to the personal link when email registration is off', async () => {
    const page = await render(false);

    expect(page.querySelector('app-email-code-form')).toBeNull();
    expect(page.textContent).toContain('persoonlijke link');
    expect(page.textContent).toContain('Login als operator');
  });
});
