import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

sequelize.sync({ alter: true });

export class Purchase extends Model {
    public id!: number;
    public productId!: number;
    public quantity!: number;
    public isReturned!: boolean;
    public returnDate!: Date;
}

Purchase.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    isReturned: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    returnDate: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    sequelize,
    modelName: 'Purchase',
    timestamps: true
});