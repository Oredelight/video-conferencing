    // src/models/Room.ts
import { Schema, model, Document } from 'mongoose';

export enum RoomStatus {
  SCHEDULED = 'scheduled',
  ONGOING = 'ongoing',
  ENDED = 'ended',
  CANCELLED = 'cancelled'
}

export interface IRoom extends Document {
  title: string;
  description: string;
  tag: string;
  roomImage: string;
  status: RoomStatus;
  participants: Schema.Types.ObjectId[];
  hostId: Schema.Types.ObjectId;
  isPrivateRoom: boolean;
  roomStartTime: Date;
  duration: number;
  roomEndTime: Date;
  createdAt: Date;
}

const roomSchema = new Schema<IRoom>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  tag: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  roomImage: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: Object.values(RoomStatus),
    default: RoomStatus.SCHEDULED
  },
  participants: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  hostId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPrivateRoom: {
    type: Boolean,
    default: false
  },
  roomStartTime: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true,
    min: 1,
    max: 480 // Max 8 hours
  },
  roomEndTime: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save hook to calculate roomEndTime if not provided
roomSchema.pre('save', function(next) {
  if (!this.roomEndTime) {
    this.roomEndTime = new Date(this.roomStartTime.getTime() + this.duration * 60000);
  }
  next();
});

export const Room = model<IRoom>('Room', roomSchema);