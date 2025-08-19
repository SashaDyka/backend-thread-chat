import type { Message } from './message.js';
export declare class MessageDB {
    getAllMessages(): Message[];
    createMessage(message: Message): Message;
    getMessageById(id: string): Message | undefined;
    updateMessage(id: string, data: {
        userId?: string;
        text?: string;
    }): Message | undefined;
    deleteMessage(id: string): boolean;
}
//# sourceMappingURL=messageDB.d.ts.map