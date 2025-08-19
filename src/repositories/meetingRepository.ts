import { LoggerService } from "@/config/winston.logger";
import { IRoom, Room } from "@/models/Room";
import { Inject, Service } from "typedi";

@Service('meetingRepository')
export class MeetingRepository {
    constructor(
        @Inject('logger') private logger: LoggerService
    ) {}

    async createRoom(roomData : any) {
        const newRoom : IRoom = await Room.create(roomData);
        await newRoom.save();
        return newRoom;
    }
}