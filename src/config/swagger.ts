import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {

    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Simple TypeScript Backend API',
            version: '1.0.0',
            description: 'API documentation for the Simple TypeScript Backend project'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ],
    },
    apis: ['./src/routes/*.ts', './src/models/*.ts']

}
export const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;