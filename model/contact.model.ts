import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

export class Contact extends Model {
    public id!: number;
    public username!: string;
    public email!: string;
    public telephone!: string;
    public message!: string;
}


Contact.init({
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
    telephone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    message: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Contact',
    timestamps: true
});

export default Contact