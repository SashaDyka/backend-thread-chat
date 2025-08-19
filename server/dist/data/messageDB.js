import crypto from 'crypto';
const initialMessages = [
    {
        id: crypto.randomUUID(),
        userId: 'Liam',
        text: "Hey everyone, hope you're all having a great week!",
        createdAt: Date.now() - 150000
    },
    {
        id: crypto.randomUUID(),
        userId: 'Olivia',
        text: "Thanks, you too! Just finished a big meeting.",
        createdAt: Date.now() - 110000
    },
    {
        id: crypto.randomUUID(),
        userId: 'Noah',
        text: "I'm looking for some help with a new feature. Any ideas?",
        createdAt: Date.now() - 75000
    },
    {
        id: crypto.randomUUID(),
        userId: 'Ava',
        text: "I might be able to help, Noah. What's the problem?",
        createdAt: Date.now() - 40000
    },
    {
        id: crypto.randomUUID(),
        userId: 'Ethan',
        text: "Good to see you all. I've been working on a new design concept.",
        createdAt: Date.now() - 15000
    }
];
let messages = [...initialMessages];
export class MessageDB {
    getAllMessages() {
        return messages;
    }
    createMessage(message) {
        messages.push(message);
        return message;
    }
    getMessageById(id) {
        return messages.find(msg => msg.id === id);
    }
    updateMessage(id, data) {
        const messageToUpdate = messages.find(msg => msg.id === id);
        if (messageToUpdate) {
            if (data.userId !== undefined) {
                messageToUpdate.userId = data.userId;
            }
            if (data.text !== undefined) {
                messageToUpdate.text = data.text;
            }
            return messageToUpdate;
        }
        return undefined;
    }
    deleteMessage(id) {
        const initialLength = messages.length;
        messages = messages.filter(msg => msg.id !== id);
        return messages.length < initialLength;
    }
}
//# sourceMappingURL=messageDB.js.map