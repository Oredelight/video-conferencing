import { Inject, Service } from 'typedi';
import { IRoom, Room } from '../models/Room';
import { LoggerService } from '../config/winston.logger';
import {
    AddParticipantDTO,
    CreateRoomDTO,
    RemoveParticipantDTO,
    UpdateRoomDTO,
} from '../dtos/room.dto';
import { MeetingRepository } from '@/repositories/meetingRepository';

@Service('roomService')
export default class RoomService {
    constructor(
        @Inject('logger') private logger: LoggerService,
        @Inject('meetingRepository') private meetingRepository: MeetingRepository,
    ) {}

    async createRoom(roomData: CreateRoomDTO, hostId: string): Promise<IRoom> {
        this.logger.info(`Creating new room for host: ${hostId}`);

        // Added this to Calculate roomEndTime if not provided
        const roomEndTime: Date =
            roomData.endTime ||
            new Date(roomData.startTime.getTime() + roomData.durationInSeconds * 1000);

        //TODO:change type from any
        const newRoomData: any = {
            ...roomData,
            hostId,
            roomEndTime,
            participants: [hostId],
        };

        const newRoom: IRoom = await this.meetingRepository.createRoom(newRoomData);

        this.logger.info(`Room created successfully with ID: ${newRoom._id}`);
        return newRoom;
    }

    async getAllRooms(filter: any = {}): Promise<IRoom[]> {
        return Room.find(filter)
            .populate('participants hostId', 'name email avatar')
            .sort({ createdAt: -1 });
    }

    async getRoomById(roomId: string): Promise<IRoom | null> {
        this.logger.info(`Fetching room with ID: ${roomId}`);

        try {
            return await Room.findById(roomId).populate('participants hostId', 'name email avatar');
        } catch (error) {
            this.logger.error(`Error finding room by ID ${roomId}: ${(error as Error).message}`);
            return null;
        }
    }

    async updateRoom(roomId: string, updateData: UpdateRoomDTO): Promise<IRoom | null> {
        this.logger.info(`Updating room ${roomId} with data: ${JSON.stringify(updateData)}`);

        if (updateData.startTime || updateData.duration) {
            const room = await Room.findById(roomId);
            if (!room) return null;

            const newStartTime = updateData.startTime || room.startTime;
            const newDuration = updateData.duration || room.durationInSeconds;
            updateData.endTime = new Date(newStartTime.getTime() + newDuration * 60000);
        }

        return Room.findByIdAndUpdate(
            roomId,
            { $set: updateData },
            { new: true, runValidators: true },
        ).populate('participants hostId', 'name email avatar');
    }

    async deleteRoom(roomId: string): Promise<boolean> {
        this.logger.info(`Deleting room with ID: ${roomId}`);
        const result = await Room.deleteOne({ _id: roomId });
        return result.deletedCount === 1;
    }

    async addParticipant(
        roomId: string,
        participantData: AddParticipantDTO,
    ): Promise<IRoom | null> {
        // The participants array expects ObjectIds, but we're using string userIds for mediasoup
        if (!/^[0-9a-fA-F]{24}$/.test(participantData.userId)) {
            return Room.findById(roomId).populate('participants hostId', 'name email avatar');
        }

        return Room.findByIdAndUpdate(
            roomId,
            { $addToSet: { participants: participantData.userId } },
            { new: true },
        ).populate('participants hostId', 'name email avatar');
    }

    async removeParticipant(
        roomId: string,
        participantData: RemoveParticipantDTO,
    ): Promise<IRoom | null> {
        if (!/^[0-9a-fA-F]{24}$/.test(participantData.userId)) {
            return Room.findById(roomId).populate('participants hostId', 'name email avatar');
        }

        return Room.findByIdAndUpdate(
            roomId,
            { $pull: { participants: participantData.userId } },
            { new: true },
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

    async updateRoomStatus(roomId: string): Promise<IRoom | null> {
        // this.logger.info(`Updating room ${roomId} status to ${status}`);
        return Room.findByIdAndUpdate(roomId, { new: true });
    }

    async getUpcomingRooms(userId: string): Promise<IRoom[]> {
        this.logger.info(`Fetching upcoming rooms for user: ${userId}`);
        const now = new Date();
        return Room.find({
            $or: [{ hostId: userId }, { participants: userId }],
            //   roomStartTime: { $gt: now },
            //   status: { $in: [RoomStatus.SCHEDULED, RoomStatus.ONGOING] }
        })
            .populate('participants hostId', 'name email avatar')
            .sort({ roomStartTime: 1 });
    }
}
