import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class RolePermission extends Model {}

RolePermission.init({
  roleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'roles', key: 'id' },
  },
  permissionId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'permissions', key: 'id' },
  },
}, {
  sequelize,
  tableName: 'role_permissions',
  timestamps: false,
});

export default RolePermission;