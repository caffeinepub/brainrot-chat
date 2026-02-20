import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Message {
    memeId?: bigint;
    text: string;
    sender: Principal;
    timestamp: bigint;
}
export interface Meme {
    id: bigint;
    blob: ExternalBlob;
    caption: string;
    uploadTime: bigint;
}
export interface backendInterface {
    dequeue(): Promise<Principal>;
    enqueue(): Promise<void>;
    finishChat(chatId: Principal): Promise<void>;
    getAllMemes(): Promise<Array<Meme>>;
    getMemeLikes(): Promise<Array<[string, bigint]>>;
    getNextChatMatch(): Promise<Principal | null>;
    getQueuedUsers(): Promise<Array<Principal>>;
    likeMeme(memeId: bigint): Promise<bigint>;
    reportUser(reported: Principal): Promise<void>;
    sendMessage(chatId: Principal, message: Message): Promise<void>;
    startChat(user1: Principal, user2: Principal): Promise<void>;
}
