import { Router } from 'express';
import { RoomController } from '../../../controllers/roomController';
import { Container } from 'typedi';
import { tempAuthBypass } from '../../../middlewares/tempAuth';

const router = Router();
const roomController = Container.get(RoomController);

router.use(tempAuthBypass);

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management endpoints
 * 
 * components:
 *   schemas:
 *     Room:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated ID of the room
 *         title:
 *           type: string
 *           description: Room title
 *         description:
 *           type: string
 *           description: Room description
 *         tag:
 *           type: string
 *           description: Room tag or category
 *         roomImage:
 *           type: string
 *           format: uri
 *           description: URL to room image
 *         status:
 *           type: string
 *           enum: [scheduled, ongoing, ended, cancelled]
 *           default: scheduled
 *           description: Current status of the room
 *         participants:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/User'
 *           description: List of participants in the room
 *         hostId:
 *           type: string
 *           description: ID of the room host
 *         isPrivateRoom:
 *           type: boolean
 *           default: false
 *           description: Whether the room is private
 *         roomStartTime:
 *           type: string
 *           format: date-time
 *           description: Room start time
 *         duration:
 *           type: integer
 *           minimum: 1
 *           maximum: 480
 *           description: Duration in minutes
 *         roomEndTime:
 *           type: string
 *           format: date-time
 *           description: Room end time
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 * 
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated ID of the user
 *         email:
 *           type: string
 *           format: email
 *           description: User's email address
 *         firstName:
 *           type: string
 *           description: User's first name
 *         lastName:
 *           type: string
 *           description: User's last name
 *         profileImageString:
 *           type: string
 *           description: URL to profile image
 *         accountType:
 *           type: string
 *           enum: [basic, google]
 *           default: basic
 *           description: Account type
 *         isActivated:
 *           type: boolean
 *           default: false
 *           description: Whether the account is activated
 * 
 *     CreateRoomDTO:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - tag
 *         - roomStartTime
 *         - duration
 *       properties:
 *         title:
 *           type: string
 *           example: Weekly Team Meeting
 *         description:
 *           type: string
 *           example: Our regular weekly sync
 *         tag:
 *           type: string
 *           example: team
 *         roomImage:
 *           type: string
 *           format: uri
 *           example: https://example.com/room.jpg
 *         isPrivateRoom:
 *           type: boolean
 *           example: false
 *         roomStartTime:
 *           type: string
 *           format: date-time
 *           example: 2023-12-31T14:00:00Z
 *         duration:
 *           type: integer
 *           example: 60
 * 
 *     UpdateRoomDTO:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: Updated Team Meeting
 *         description:
 *           type: string
 *           example: Updated agenda
 *         tag:
 *           type: string
 *           example: updated-tag
 *         roomImage:
 *           type: string
 *           format: uri
 *           example: https://example.com/new-room.jpg
 *         status:
 *           type: string
 *           enum: [scheduled, ongoing, ended, cancelled]
 *           example: ongoing
 *         isPrivateRoom:
 *           type: boolean
 *           example: true
 *         roomStartTime:
 *           type: string
 *           format: date-time
 *           example: 2024-01-07T15:00:00Z
 *         duration:
 *           type: integer
 *           example: 90
 * 
 *     AddParticipantDTO:
 *       type: object
 *       required:
 *         - userId
 *       properties:
 *         userId:
 *           type: string
 *           example: 5f8d0d55b54764421b7156d3
 * 
 *     RemoveParticipantDTO:
 *       type: object
 *       required:
 *         - userId
 *       properties:
 *         userId:
 *           type: string
 *           example: 5f8d0d55b54764421b7156d3
 * 
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /rooms:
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
 *             $ref: '#/components/schemas/CreateRoomDTO'
 *     responses:
 *       201:
 *         description: Room created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Unauthorized
 */
router.post('/', roomController.createRoom);

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Get all rooms with optional filtering
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [scheduled, ongoing, ended, cancelled]
 *         description: Filter by room status
 *     responses:
 *       200:
 *         description: List of rooms retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 */
router.get('/', roomController.getAllRooms);

/**
 * @swagger
 * /rooms/{id}:
 *   get:
 *     summary: Get a room by ID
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
 *         description: Room retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', roomController.getRoomById);

/**
 * @swagger
 * /rooms/{id}:
 *   put:
 *     summary: Update a room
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
 *             $ref: '#/components/schemas/UpdateRoomDTO'
 *     responses:
 *       200:
 *         description: Room updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Only room host can update
 */
router.put('/:id', roomController.updateRoom);

/**
 * @swagger
 * /rooms/{id}:
 *   delete:
 *     summary: Delete a room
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
 *         description: Room deleted successfully
 *       404:
 *         description: Room not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Only room host can delete
 */
router.delete('/:id', roomController.deleteRoom);

/**
 * @swagger
 * /rooms/{id}/participants:
 *   post:
 *     summary: Add participant to room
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
 *             $ref: '#/components/schemas/AddParticipantDTO'
 *     responses:
 *       200:
 *         description: Participant added successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room or user not found
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: User already in room
 */
router.post('/:id/participants', roomController.addParticipant);

/**
 * @swagger
 * /rooms/{id}/participants:
 *   delete:
 *     summary: Remove participant from room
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
 *             $ref: '#/components/schemas/RemoveParticipantDTO'
 *     responses:
 *       200:
 *         description: Participant removed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       404:
 *         description: Room or user not found
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: User not in room
 */
router.delete('/:id/participants', roomController.removeParticipant);

export default router;