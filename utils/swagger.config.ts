const swaggerTsDoc = require('swagger-jsdoc')

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Shop',
            version: '1.0.0',
            description: 'Shop documentation',
        },
    },
    apis: ['./router/*.ts']
}

const swaggerConfig = swaggerTsDoc(swaggerOptions)
export default swaggerConfig