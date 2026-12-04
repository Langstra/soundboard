import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders } from '@angular/core';

const EMAIL_REGISTRATION_ENABLED = new InjectionToken<boolean>('EMAIL_REGISTRATION_ENABLED');

export function provideEmailRegistration(enabled: boolean): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: EMAIL_REGISTRATION_ENABLED, useValue: enabled }]);
}

export function injectIsEmailRegistrationEnabled(): boolean {
  return inject(EMAIL_REGISTRATION_ENABLED);
}
