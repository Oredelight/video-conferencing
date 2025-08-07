import { Queue } from "bullmq";
declare const userSignedUpQueue: Queue;
declare const resetPasswordEmailQueue: Queue;
export { userSignedUpQueue, resetPasswordEmailQueue };
