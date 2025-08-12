import { Request, Response, NextFunction } from 'express';
import Contact from '../model/contact.model';
import { BaseError } from '../error/baseError';

Contact.sync({ force: false });

export const addContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, email, telephone, message } = req.body;
        const contact = await Contact.findOne({ where: { email } });

        if (contact) {
            throw BaseError.UnAuthorized("Email already exists")
        }

        await Contact.create({ username, email, telephone, message });

        res.status(200).json({ message: 'Message sent' });
    } catch (error: any) {
        next(error);
    }
}


export const getAllContacts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contacts = await Contact.findAll();
        res.status(200).json(contacts);
    } catch (error: any) {
        next(error);
    }
}


export const getOneContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await Contact.findByPk(+req.params.id as number);

        if (!contact) {
            throw BaseError.NotFound("Contact not found");
        }

        res.status(200).json(contact);
    } catch (error: any) {
        next(error);
    }
}


export const deleteContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await Contact.findByPk(+req.params.id as number);

        if (!contact) {
            throw BaseError.NotFound("Contact not found");
        }

        await contact.destroy();
        res.status(200).json("Deleted contact");
    } catch (error: any) {
        next(error);
    }
}