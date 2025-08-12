import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

export class Product extends Model {
    public id!: number;
    public name!: string;
    public description!: string;
    public price!: number;
    public color!: string[];
    public sales!: number;
    public category!: string;
    public image!: string;
    public flashSales!: number;
    public startDate!: Date;
    public endDate!: Date;
    quantity: any;
}


Product.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    color: {
        type: DataTypes.ENUM('black', 'white', 'red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'brown', 'gray'),
        allowNull: false
    },
    sales: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false
    },
    flashSales: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    startDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    endDate: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    sequelize,
    modelName: 'Product',
    timestamps: true
});

export default Product