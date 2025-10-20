import { Router } from 'express';
import { RoomController } from '../../../controllers/roomController';
import { Container } from 'typedi';
import { AuthMiddleware } from '../../../middlewares/authMiddleware';

const roomRouter: Router = Router();
const roomController = Container.get(RoomController);
const authMiddleware = Container.get(AuthMiddleware);

roomRouter.use(authMiddleware.checkAccessToken);

/**
 * @swagger
 * components:
 *   schemas:
 *     Room:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "507f1f77bcf86cd799439011"
 *         title:
 *           type: string
 *           example: "Team Meeting"
 *         description:
 *           type: string
 *           example: "Weekly team sync meeting"
 *         tag:
 *           type: string
 *           example: "business"
 *         roomBanner:
 *           type: string
 *           example: ""
 *         roomCode:
 *           type: string
 *           example: "ABC123"
 *         startTime:
 *           type: string
 *           format: date-time
 *           example: "2024-01-15T10:00:00Z"
 *         durationInSeconds:
 *           type: integer
 *           example: 3600
 *         endTime:
 *           type: string
 *           format: date-time
 *           example: "2024-01-15T11:00:00Z"
 *         isPrivate:
 *           type: boolean
 *           example: false
 *         hostId:
 *           type: string
 *           example: "507f1f77bcf86cd799439011"
 *         participants:
 *           type: array
 *           items:
 *             type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2024-01-14T08:00:00Z"
 *     Error:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: "Error message"
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management endpoints
 */

/**
 * @swagger
 * /api/rooms/create:
 *   post:
 *     summary: Create a new room
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - tag
 *               - startTime
 *               - durationInSeconds
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 example: "Team Meeting"
 *               description:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 500
 *                 example: "Weekly team sync meeting"
 *               tag:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 50
 *                 example: "business"
 *               roomBanner:
 *                 type: string
 *                 example: ""
 *               startTime:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-01-15T10:00:00Z"
 *               durationInSeconds:
 *                 type: integer
 *                 minimum: 60
 *                 maximum: 28800
 *                 example: 3600
 *               isPrivate:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Room created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Room created successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Room'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.post('/create', roomController.createRoom);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         description: Filter rooms by tag
 *       - in: query
 *         name: isPrivate
 *         schema:
 *           type: boolean
 *         description: Filter rooms by privacy status
 *     responses:
 *       200:
 *         description: List of all rooms retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Rooms fetched successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Room'
 *       500:
 *         description: Internal server error
 */
roomRouter.get('/', roomController.getAllRooms);

/**
 * @swagger
 * /api/rooms/host:
 *   get:
 *     summary: Get rooms created by current host
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Host's rooms retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Rooms fetched successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Room'
 *       500:
 *         description: Internal server error
 */
roomRouter.get('/host', roomController.getRoomsByHost);

/**
 * @swagger
 * /api/rooms/{id}:
 *   get:
 *     summary: Get room by ID
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room ID
 *     responses:
 *       200:
 *         description: Room details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Room fetched successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.get('/:id', roomController.getRoomById);

/**
 * @swagger
 * /api/rooms/{id}/participants:
 *   post:
 *     summary: Add participant to room (Host only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439012"
 *     responses:
 *       200:
 *         description: Participant added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Participant added successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.post('/:id/participants', roomController.addParticipant);

/**
 * @swagger
 * /api/rooms/{id}/participants:
 *   delete:
 *     summary: Remove participant from room (Host only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Room ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: "507f1f77bcf86cd799439012"
 *     responses:
 *       200:
 *         description: Participant removed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Participant removed successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.delete('/:id/participants', roomController.removeParticipant);

/**
 * @swagger
 * /api/rooms/join:
 *   post:
 *     summary: Join a room using room code
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - roomCode
 *             properties:
 *               roomCode:
 *                 type: string
 *                 example: "ABC123"
 *     responses:
 *       200:
 *         description: Successfully joined room
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Joined room successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     room:
 *                       $ref: '#/components/schemas/Room'
 *                     participant:
 *                       type: object
 *       400:
 *         description: User already active in this room
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Room not found with this code
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.post('/join', roomController.joinRoomByCode);

/**
 * @swagger
 * /api/rooms/code/{code}:
 *   get:
 *     summary: Get room details by code (Public)
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *         description: Room code
 *     responses:
 *       200:
 *         description: Room details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Room details fetched successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found with this code
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 */
roomRouter.get('/code/:code', roomController.getRoomByCode);

export default roomRouter;