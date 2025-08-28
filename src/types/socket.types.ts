export interface RoomJoinData {
    roomId: string;
    userId: string;
}

export interface ClientToServerEvents {
    'join-room': (data: RoomJoinData) => void;
}

export interface ServerToClientEvents {
    'join-room-success': (data: { roomId: string; message: string }) => void;
    'join-room-error': (data: { message: string }) => void;
}
