import { Router } from 'express';
import { RoomController } from '../../../controllers/roomController';
import { Container } from 'typedi';
// import { tempAuthBypass } from '../../../middlewares/tempAuth';
import { AuthMiddleware } from '../../../middlewares/authMiddleware';

const roomRouter: Router = Router();
const roomController = Container.get(RoomController);


roomRouter.use(AuthMiddleware);

roomRouter.post('/create', roomController.createRoom);
roomRouter.get('/', roomController.getAllRooms);
roomRouter.get('/host', roomController.getRoomsByHost);
roomRouter.get('/:id', roomController.getRoomById);


roomRouter.post('/:id/participants', roomController.addParticipant);
roomRouter.delete('/:id/participants', roomController.removeParticipant);


roomRouter.post('/join', roomController.joinRoomByCode);
roomRouter.get('/code/:code', roomController.getRoomByCode);

export default roomRouter;
