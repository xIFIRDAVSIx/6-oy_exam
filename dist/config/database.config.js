"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const sequelize = new sequelize_1.Sequelize({
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '1234',
    database: 'crm',
    dialect: 'postgres',
    logging: false
});
sequelize.authenticate()
    .then(() => {
    console.log('Successfully connected to the database');
})
    .catch((error) => {
    console.error(error.message);
});
sequelize.sync({ force: false });
exports.default = sequelize;
