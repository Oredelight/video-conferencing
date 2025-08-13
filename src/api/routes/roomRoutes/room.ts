import { Router } from 'express';
import { RoomController } from '../../../controllers/roomController';
import { Container } from 'typedi';

const router = Router();
const roomController = Container.get(RoomController);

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
 * /api/rooms:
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
 * /api/rooms:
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
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         description: Filter by room tag
 *       - in: query
 *         name: isPrivateRoom
 *         schema:
 *           type: boolean
 *         description: Filter by room privacy
 *     responses:
 *       200:
 *         description: Rooms fetched successfully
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
 * /api/rooms/upcoming:
 *   get:
 *     summary: Get upcoming rooms
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Upcoming rooms fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 */
router.get('/upcoming', roomController.getUpcomingRooms);

/**
 * @swagger
 * /api/rooms/host:
 *   get:
 *     summary: Get rooms hosted by current user
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Host rooms fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 */
router.get('/host', roomController.getRoomsByHost);

/**
 * @swagger
 * /api/rooms/participant:
 *   get:
 *     summary: Get rooms where current user is a participant
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Participant rooms fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 */
router.get('/participant', roomController.getRoomsByParticipant);

/**
 * @swagger
 * /api/rooms/{roomId}:
 *   get:
 *     summary: Get room by ID
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the room to retrieve
 *     responses:
 *       200:
 *         description: Room details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Room not found
 */
router.get('/:roomId', roomController.getRoomById);

/**
 * @swagger
 * /api/rooms/{roomId}:
 *   put:
 *     summary: Update a room
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the room to update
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
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Room not found
 */
router.put('/:roomId', roomController.updateRoom);

/**
 * @swagger
 * /api/rooms/{roomId}:
 *   delete:
 *     summary: Delete a room
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the room to delete
 *     responses:
 *       204:
 *         description: Room deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Room not found
 */
router.delete('/:roomId', roomController.deleteRoom);

/**
 * @swagger
 * /api/rooms/{roomId}/participants:
 *   post:
 *     summary: Add participant to a room
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the room
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddParticipantDTO'
 *     responses:
 *       200:
 *         description: Participant added successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Room not found
 */
router.post('/:roomId/participants', roomController.addParticipant);

/**
 * @swagger
 * /api/rooms/{roomId}/participants:
 *   delete:
 *     summary: Remove participant from a room
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the room
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RemoveParticipantDTO'
 *     responses:
 *       200:
 *         description: Participant removed successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Room not found or user not participant
 */
router.delete('/:roomId/participants', roomController.removeParticipant);

export default router;