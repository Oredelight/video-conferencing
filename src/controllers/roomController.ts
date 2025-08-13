// src/controllers/roomController.ts
import { Service, Inject } from 'typedi';
import { Request, Response, NextFunction } from 'express';
import RoomService from '../services/roomService'; // Change to default import
import { Logger } from 'winston';
import { 
  CreateRoomDTO, 
  UpdateRoomDTO, 
  AddParticipantDTO, 
  RemoveParticipantDTO,
  CreateRoomSchema,
  UpdateRoomSchema,
  AddParticipantSchema,
  RemoveParticipantSchema
} from '../dtos/room.dto';
import CustomResponse from '../utils/shared/CustomResponse';
import { BadRequestError } from '../utils/shared/customErrorClasses';

@Service()
export class RoomController {
  constructor(
    @Inject('roomService') private roomService: RoomService, // Keep as RoomService type
    @Inject('logger') private logger: Logger,
  ) {}

  // Create a new room
  public createRoom = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      this.logger.info(`Creating room request: ${JSON.stringify(req.body)}`);
      
      // Validate request body
      const validatedData: CreateRoomDTO = CreateRoomSchema.parse(req.body);
      
      // Get hostId from authenticated user (set by auth middleware)
      const hostId = (req as any).user._id;
      
      const room = await this.roomService.createRoom(validatedData, hostId);
      return customResponse.success(201, 'Room created successfully', room);
    } catch (error) {
      next(error);
    }
  };

  // Get all rooms with optional filtering
  public getAllRooms = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      this.logger.info('Fetching all rooms');
      
      // Build filter from query parameters
      const filter: any = {};
      if (req.query.status) filter.status = req.query.status;
      if (req.query.tag) filter.tag = req.query.tag;
      if (req.query.isPrivateRoom !== undefined) {
        filter.isPrivateRoom = req.query.isPrivateRoom === 'true';
      }
      
      const rooms = await this.roomService.getAllRooms(filter);
      return customResponse.success(200, 'Rooms fetched successfully', rooms);
    } catch (error) {
      next(error);
    }
  };

  // Get room by ID
  public getRoomById = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const { roomId } = req.params;
      this.logger.info(`Fetching room with ID: ${roomId}`);
      
      const room = await this.roomService.getRoomById(roomId);
      if (!room) {
        throw new BadRequestError(req, 'Room not found');
      }
      
      return customResponse.success(200, 'Room fetched successfully', room);
    } catch (error) {
      next(error);
    }
  };

  // Update room
  public updateRoom = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const { roomId } = req.params;
      this.logger.info(`Updating room ${roomId}: ${JSON.stringify(req.body)}`);
      
      const validatedData: UpdateRoomDTO = UpdateRoomSchema.parse(req.body);
      
      const room = await this.roomService.updateRoom(roomId, validatedData);
      if (!room) {
        throw new BadRequestError(req, 'Room not found');
      }
      
      return customResponse.success(200, 'Room updated successfully', room);
    } catch (error) {
      next(error);
    }
  };

  // Delete room
  public deleteRoom = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const { roomId } = req.params;
      this.logger.info(`Deleting room with ID: ${roomId}`);
      
      const deleted = await this.roomService.deleteRoom(roomId);
      if (!deleted) {
        throw new BadRequestError(req, 'Room not found');
      }
      
      return customResponse.success(200, 'Room deleted successfully');
    } catch (error) {
      next(error);
    }
  };

  // Add participant to room
  public addParticipant = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const { roomId } = req.params;
      this.logger.info(`Adding participant to room ${roomId}: ${JSON.stringify(req.body)}`);
      
      const validatedData: AddParticipantDTO = AddParticipantSchema.parse(req.body);
      
      const room = await this.roomService.addParticipant(roomId, validatedData);
      if (!room) {
        throw new BadRequestError(req, 'Room not found');
      }
      
      return customResponse.success(200, 'Participant added successfully', room);
    } catch (error) {
      next(error);
    }
  };

  // Remove participant from room
  public removeParticipant = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const { roomId } = req.params;
      this.logger.info(`Removing participant from room ${roomId}: ${JSON.stringify(req.body)}`);
      
      const validatedData: RemoveParticipantDTO = RemoveParticipantSchema.parse(req.body);
      
      const room = await this.roomService.removeParticipant(roomId, validatedData);
      if (!room) {
        throw new BadRequestError(req, 'Room not found');
      }
      
      return customResponse.success(200, 'Participant removed successfully', room);
    } catch (error) {
      next(error);
    }
  };

  // Get rooms by host
  public getRoomsByHost = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const hostId = (req as any).user._id;
      this.logger.info(`Fetching rooms for host: ${hostId}`);
      
      const rooms = await this.roomService.getRoomsByHost(hostId);
      return customResponse.success(200, 'Rooms fetched successfully', rooms);
    } catch (error) {
      next(error);
    }
  };

  // Get rooms where user is a participant
  public getRoomsByParticipant = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const userId = (req as any).user._id;
      this.logger.info(`Fetching rooms for participant: ${userId}`);
      
      const rooms = await this.roomService.getRoomsByParticipant(userId);
      return customResponse.success(200, 'Rooms fetched successfully', rooms);
    } catch (error) {
      next(error);
    }
  };

  // Get upcoming rooms for user
  public getUpcomingRooms = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      const userId = (req as any).user._id;
      this.logger.info(`Fetching upcoming rooms for user: ${userId}`);
      
      const rooms = await this.roomService.getUpcomingRooms(userId);
      return customResponse.success(200, 'Upcoming rooms fetched successfully', rooms);
    } catch (error) {
      next(error);
    }
  };
}