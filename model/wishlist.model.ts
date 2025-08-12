import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

export class Wishlist extends Model {
    public id!: number;
    public userId!: number;
    public productId!: number;
}


Wishlist.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Wishlist',
    timestamps: true
});

export default Wishlist