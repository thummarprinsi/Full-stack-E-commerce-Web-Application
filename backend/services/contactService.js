import { Contact } from "../Models/contact.js";




export const saveMessageService = async (contactData) => {
    return await Contact.create(contactData);
};


export const getUserContactService = async (userId) => {
    return await Contact.find({ userId }).sort({ createdAt: -1 });
};

export const getAllMessagesService = async () => {
    return await Contact.find().populate("userId", "name email").sort({ createdAt: -1 });
};

export const updateReplyService = async (id, reply) => {
    return await Contact.findByIdAndUpdate(id, { adminReply: reply, status: "replied" }, { new: true });
};


export const deleteMessageService = async (id) => {
    return await Contact.findByIdAndDelete(id);
};