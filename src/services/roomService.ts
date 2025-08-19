import { Service, Inject } from 'typedi';
import { Room, IRoom, RoomStatus } from '../models/Room';
import { LoggerService } from '../config/winston.logger'; 
import { CreateRoomDTO, UpdateRoomDTO, AddParticipantDTO, RemoveParticipantDTO } from '../dtos/room.dto';
import { meetingRepository } from '@/repositories/meetingRepository';

@Service('roomService')
export default class RoomService {
  constructor(
    @Inject('logger') private logger: LoggerService,
    @Inject('meetingRepository') private meetingRepository: meetingRepository
  ) {}

  async createRoom(roomData: CreateRoomDTO, hostId: string): Promise<IRoom> {
    this.logger.info(`Creating new room for host: ${hostId}`);

    // Added this to Calculate roomEndTime if not provided
    const roomEndTime : Date = roomData.roomEndTime ||
      new Date(roomData.roomStartTime.getTime() + roomData.duration * 60000);
    
    //TODO:change type from any
    const newRoomData :any = {
      ...roomData,
      hostId,
      roomEndTime,
      participants: [hostId] 
    };

    const newRoom : IRoom = await this.meetingRepository.createRoom(newRoomData)

    this.logger.info(`Room created successfully with ID: ${newRoom._id}`);
    return newRoom;
  }


  async getAllRooms(filter: any = {}): Promise<IRoom[]> {
    this.logger.info(`Fetching rooms with filter: ${JSON.stringify(filter)}`);
    return Room.find(filter)
      .populate('participants hostId', 'name email avatar')
      .sort({ createdAt: -1 });
  }

  
  async getRoomById(roomId: string): Promise<IRoom | null> {
    this.logger.info(`Fetching room with ID: ${roomId}`);
    return Room.findById(roomId)
      .populate('participants hostId', 'name email avatar');
  }


  async updateRoom(roomId: string, updateData: UpdateRoomDTO): Promise<IRoom | null> {
    this.logger.info(`Updating room ${roomId} with data: ${JSON.stringify(updateData)}`);
    

    if (updateData.roomStartTime || updateData.duration) {
      const room = await Room.findById(roomId);
      if (!room) return null;
      
      const newStartTime = updateData.roomStartTime || room.roomStartTime;
      const newDuration = updateData.duration || room.duration;
      updateData.roomEndTime = new Date(newStartTime.getTime() + newDuration * 60000);
    }
    
    return Room.findByIdAndUpdate(
      roomId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).populate('participants hostId', 'name email avatar');
  }


  async deleteRoom(roomId: string): Promise<boolean> {
    this.logger.info(`Deleting room with ID: ${roomId}`);
    const result = await Room.deleteOne({ _id: roomId });
    return result.deletedCount === 1;
  }


  async addParticipant(roomId: string, participantData: AddParticipantDTO): Promise<IRoom | null> {
    this.logger.info(`Adding participant ${participantData.userId} to room ${roomId}`);
    return Room.findByIdAndUpdate(
      roomId,
      { $addToSet: { participants: participantData.userId } },
      { new: true }
    ).populate('participants hostId', 'name email avatar');
  }

  
  async removeParticipant(roomId: string, participantData: RemoveParticipantDTO): Promise<IRoom | null> {
    this.logger.info(`Removing participant ${participantData.userId} from room ${roomId}`);
    return Room.findByIdAndUpdate(
      roomId,
      { $pull: { participants: participantData.userId } },
      { new: true }
    ).populate('participants hostId', 'name email avatar');
  }


  async getRoomsByHost(hostId: string): Promise<IRoom[]> {
    this.logger.info(`Fetching rooms for host: ${hostId}`);
    return Room.find({ hostId })
      .populate('participants hostId', 'name email avatar')
      .sort({ roomStartTime: 1 });
  }


  async getRoomsByParticipant(userId: string): Promise<IRoom[]> {
    this.logger.info(`Fetching rooms for participant: ${userId}`);
    return Room.find({ participants: userId })
      .populate('participants hostId', 'name email avatar')
      .sort({ roomStartTime: 1 });
  }

  
  async updateRoomStatus(roomId: string, status: RoomStatus): Promise<IRoom | null> {
    this.logger.info(`Updating room ${roomId} status to ${status}`);
    return Room.findByIdAndUpdate(
      roomId,
      { $set: { status } },
      { new: true }
    );
  }

  
  async getUpcomingRooms(userId: string): Promise<IRoom[]> {
    this.logger.info(`Fetching upcoming rooms for user: ${userId}`);
    const now = new Date();
    return Room.find({
      $or: [
        { hostId: userId },
        { participants: userId }
      ],
      roomStartTime: { $gt: now },
      status: { $in: [RoomStatus.SCHEDULED, RoomStatus.ONGOING] }
    })
    .populate('participants hostId', 'name email avatar')
    .sort({ roomStartTime: 1 });
  }
}