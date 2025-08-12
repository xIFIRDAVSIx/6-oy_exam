import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database.config';

sequelize.sync({ force: false });

class User extends Model {
    public id!: number;
    public username!: string;
    public email!: string;
    public password!: string;
    public otp!: number;
    public otpTime!: number;
    public isVerified!: boolean;
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    otp: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    otpTime: {
        type: DataTypes.BIGINT,
        allowNull: false
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'User',
    timestamps: true
});

export default User