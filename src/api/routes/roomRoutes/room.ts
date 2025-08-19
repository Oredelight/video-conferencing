import { Router } from 'express';
import { RoomController } from '../../../controllers/roomController';
import { Container } from 'typedi';
import { tempAuthBypass } from '../../../middlewares/tempAuth';

const router = Router();
const roomController = Container.get(RoomController);

router.use(tempAuthBypass);

router.post('/', roomController.createRoom);

router.get('/', roomController.getAllRooms);

router.get('/:id', roomController.getRoomById);

router.put('/:id', roomController.updateRoom);

router.delete('/:id', roomController.deleteRoom);

router.post('/:id/participants', roomController.addParticipant);

router.delete('/:id/participants', roomController.removeParticipant);

export default router;