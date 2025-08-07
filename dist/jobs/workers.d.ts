import { Worker } from 'bullmq';
declare const userSignedUpWorker: Worker<any, any, string>;
export { userSignedUpWorker, };
