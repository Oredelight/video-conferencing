import { z } from 'zod';
// import { RoomStatus } from '../models/Room';

// export const RoomStatusEnum = z.nativeEnum(RoomStatus);


const baseRoomSchema = {
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z.string().min(1, 'Description is required').max(500, 'Description too long'),
  tag: z.string().min(1, 'Tag is required').max(50, 'Tag too long'),
  roomImage: z.string().url('Invalid image URL').optional().or(z.literal('')),
  // status: RoomStatusEnum.optional(),
  isPrivateRoom: z.boolean().default(false),
  roomStartTime: z.string().min(1, 'Start time is required').refine(
    (val) => !isNaN(Date.parse(val)),
    { message: "Invalid date format" }
  ).transform((val) => new Date(val)),
  duration: z.number({
    required_error: 'Duration is required',
    invalid_type_error: 'Duration must be a number'
  }).min(1, 'Duration must be at least 1 minute').max(480, 'Duration cannot exceed 8 hours'),
  roomEndTime: z.string().optional().refine(
    (val) => !val || !isNaN(Date.parse(val)),
    { message: "Invalid date format" }
  ).transform((val) => val ? new Date(val) : undefined)
};


export const CreateRoomSchema = z.object({
  ...baseRoomSchema
}).refine(data => {
  // Validate that roomEndTime is after roomStartTime if provided
  if (data.roomEndTime) {
    return data.roomEndTime > data.roomStartTime;
  }
  return true;
}, {
  message: 'End time must be after start time',
  path: ['roomEndTime']
});


export const UpdateRoomSchema = z.object({
  title: baseRoomSchema.title.optional(),
  description: baseRoomSchema.description.optional(),
  tag: baseRoomSchema.tag.optional(),
  roomImage: baseRoomSchema.roomImage.optional(),
  // status: baseRoomSchema.status.optional(),
  isPrivateRoom: baseRoomSchema.isPrivateRoom.optional(),
  roomStartTime: baseRoomSchema.roomStartTime.optional(),
  duration: baseRoomSchema.duration.optional(),
  roomEndTime: baseRoomSchema.roomEndTime.optional()
}).refine(data => {
  // If both times are provided, validate order
  if (data.roomStartTime && data.roomEndTime) {
    return data.roomEndTime > data.roomStartTime;
  }
  return true;
}, {
  message: 'End time must be after start time',
  path: ['roomEndTime']
});


export const AddParticipantSchema = z.object({
  userId: z.string().min(1, 'User ID is required')
});


export const RemoveParticipantSchema = z.object({
  userId: z.string().min(1, 'User ID is required')
});


export type CreateRoomDTO = z.infer<typeof CreateRoomSchema>;
export type UpdateRoomDTO = z.infer<typeof UpdateRoomSchema>;
export type AddParticipantDTO = z.infer<typeof AddParticipantSchema>;
export type RemoveParticipantDTO = z.infer<typeof RemoveParticipantSchema>;