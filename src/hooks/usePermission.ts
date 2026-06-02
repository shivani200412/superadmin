import { useAppSelector } from './useAppDispatch';
import { selectUserRole } from '../features/auth/roleSelectors';
import type { AppRole } from '../types';

const ROLE_HIERARCHY: Record<AppRole, number> = { user: 0, admin: 1, superadmin: 2 };

type Resource = 'users' | 'admins' | 'roles' | 'settings' | 'audit' | 'system' | 'reports' | 'backup' | 'apikeys';

const RESOURCE_MIN_ROLE: Record<Resource, AppRole> = {
  users:    'admin',
  admins:   'superadmin',
  roles:    'superadmin',
  settings: 'admin',
  audit:    'superadmin',
  system:   'superadmin',
  reports:  'admin',
  backup:   'superadmin',
  apikeys:  'superadmin',
};

// Ownership hierarchy: superadmin > admin > user
export const ROLE_RANK: Record<AppRole, number> = ROLE_HIERARCHY;

export const isOwner = (actorRole: AppRole, targetRole: AppRole): boolean =>
  ROLE_RANK[actorRole] > ROLE_RANK[targetRole];

export const usePermission = () => {
  const role = useAppSelector(selectUserRole);

  const hasPermission = (requiredRole: AppRole): boolean => {
    if (!role) return false;
    return ROLE_HIERARCHY[role as AppRole] >= ROLE_HIERARCHY[requiredRole];
  };

  const canAccess = (resource: Resource): boolean => {
    if (!role) return false;
    const required = RESOURCE_MIN_ROLE[resource];
    return ROLE_HIERARCHY[role as AppRole] >= ROLE_HIERARCHY[required];
  };

  return { hasPermission, canAccess, role: role as AppRole | '' };
};
