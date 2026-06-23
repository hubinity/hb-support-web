import { resolveRoleAccess, roleHomePath } from './role-guard';

describe('resolveRoleAccess', () => {
  it('returns unauthenticated when the user has no session', () => {
    expect(resolveRoleAccess(false, [], 'admin')).toBe('unauthenticated');
  });

  it('denies access when the route declares no required role', () => {
    expect(resolveRoleAccess(true, ['admin'], undefined)).toBe('deny');
  });

  it('denies access when the user lacks the required realm role', () => {
    expect(resolveRoleAccess(true, ['tecnico'], 'admin')).toBe('deny');
  });

  it('allows access when the user has the required realm role', () => {
    expect(resolveRoleAccess(true, ['admin'], 'admin')).toBe('allow');
  });
});

describe('roleHomePath', () => {
  it('routes admins to /admin', () => {
    expect(roleHomePath(['admin'])).toBe('/admin');
  });

  it('routes tecnicos to /tecnico', () => {
    expect(roleHomePath(['tecnico'])).toBe('/tecnico');
  });

  it('routes atendentes to /atendente', () => {
    expect(roleHomePath(['atendente'])).toBe('/atendente');
  });

  it('returns null when no recognized role is present', () => {
    expect(roleHomePath(['operador-caixa'])).toBeNull();
  });
});
