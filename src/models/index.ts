import Role from './role';
import Permission from './Permission';
import RolePermission from './RolePermission';
import User from './User';
import RefreshToken from './RefreshToken';

// Roles <-> Permissions (muchos a muchos)
Role.belongsToMany(Permission, { through: RolePermission, foreignKey: 'roleId' });
Permission.belongsToMany(Role, { through: RolePermission, foreignKey: 'permissionId' });

// Users -> Roles
User.belongsTo(Role, { foreignKey: 'roleId' });
Role.hasMany(User, { foreignKey: 'roleId' });

// Users -> RefreshTokens
User.hasMany(RefreshToken, { foreignKey: 'userId' });
RefreshToken.belongsTo(User, { foreignKey: 'userId' });

export { Role, Permission, RolePermission, User, RefreshToken };