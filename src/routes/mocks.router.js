import { generateMockUser } from '../mocks/users.mock.js'
import { generateMockOrders } from '../mocks/orders.mock.js'
import { generateData } from '../controllers/mocks.controller.js'
import { Router } from 'express'

const router = Router()

router.get('/mockingusers', async (req, res) => {

        const users = await generateMockUser()

        res.status(200).json({
            status: 'success',
            payload: users
        })

    }
)


router.get('/mockingorders', async (req, res) => {
    try {
        // 1. Generamos el objeto de un solo usuario simulado
        const singleUser = await generateMockUser();
        
        // 2. Lo envolvemos en un arreglo para que Faker pueda leer su propiedad .length
        const mockCustomers = [singleUser];
        
        // 3. Creamos un arreglo temporal de tiendas simuladas
        const mockStores = [
            { _id: 'store_1' },
            { _id: 'store_2' },
            { _id: 'store_3' }
        ];

        // 4. Pasamos los parámetros correctos a la función
        const orders = generateMockOrders(5, mockCustomers, mockStores);

        res.status(200).json({
            status: 'success',
            payload: orders
        });
    } catch (error) {
        res.status(500).json({ 
            status: 'error', 
            error: 'INTERNAL_SERVER_ERROR',
            message: error.message 
        });
    }
});

router.post('/generateData', generateData)

export default router;