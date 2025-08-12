import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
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
        console.log('Successfully connected to the database')
    })
    .catch((error) => {
        console.error(error.message)
});

sequelize.sync({alter: true});

export default sequelize

