import { Server, Socket } from 'socket.io';
import { Inject, Service } from 'typedi';
import { LoggerService } from '@/config/winston.logger';
import RoomService from '@/services/roomService';
import { ClientToServerEvents, RoomJoinData, ServerToClientEvents } from '@/types/socket.types';

@Service('roomGateway')
export default class RoomGateway {
    private io: Server<ClientToServerEvents, ServerToClientEvents> | null = null;

    constructor(
        @Inject('logger') private logger: LoggerService,
        @Inject('roomService') private roomService: RoomService,
    ) {}

    initialize(io: Server<ClientToServerEvents, ServerToClientEvents>): void {
        this.io = io;
        this.logger.info('Room Gateway initialized');
        this.setupEventHandlers();
    }

    private setupEventHandlers(): void {
        if (!this.io) {
            this.logger.error('Socket.IO server not initialized');
            return;
        }

        this.io.on('connection', (socket: Socket<ClientToServerEvents, ServerToClientEvents>) => {
            this.logger.info(`Client connected: ${socket.id}`);

            socket.on('join-room', async (data: RoomJoinData) => {
                await this.handleJoinRoom(socket, data);
            });
        });
    }

    private async handleJoinRoom(
        socket: Socket<ClientToServerEvents, ServerToClientEvents>,
        data: RoomJoinData,
    ): Promise<void> {
        // TODO: implement
    }
}
