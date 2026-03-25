import { deleteMessageService, getAllMessagesService, getUserContactService, saveMessageService, updateReplyService } from "../services/contactService.js";


export const saveMessageController = async (req, res) => {
    try {
        

        const contactData = {
            userId: req.user.id,
            name: req.user.name,
            email: req.user.email,
            subject: req.body.subject,
            message: req.body.message
        }

        const result = await saveMessageService(contactData);
        res.status(200).json(result);
    } catch (error) {
        
        res.status(500).json({ success: false, message: error.message });
    }
}


export const getUserContactController = async (req, res) => {
    try {
        const result = await getUserContactService(req.user.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


export const getAllMessagesController = async (req, res) => {
    try {
        const result = await getAllMessagesService();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

export const updateReplyController = async (req, res) => {
    try {
        const result = await updateReplyService(req.params.id, req.body.reply);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}



export const deleteMessageController = async (req, res) => {
    try {
        const result = await deleteMessageService(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}