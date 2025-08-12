import { Request, Response, NextFunction } from 'express';
import User from '../model/user.model';
import bcrypt from "bcryptjs"
import emailService from '../utils/nodemailer';
import { accessTokenGenerate, refreshTokenGenerate } from '../utils/tokens.generator';
import { BaseError } from '../error/baseError';

User.sync({ force: false });


export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, email, password } = req.body;

        const foundedEmail = await User.findOne({ where: { email } })

        if (foundedEmail) {
            throw BaseError.UnAuthorized("Email already exists")
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const randomNumbers = Math.floor(100000 + Math.random() * 900000);
        const otpTimeNow = Date.now() + 120000

        await User.create({
            username,
            email,
            password: hashPassword,
            otp: randomNumbers,
            otpTime: otpTimeNow
        })

        await emailService(email, randomNumbers)

        res.status(201).json({ message: 'User registered' });
    } catch (error: any) {
        next(error);
    }
};


export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, otp } = req.body
        const foundedEmail = await User.findOne({ where: { email } })

        if (!foundedEmail) {
            throw BaseError.UnAuthorized("Email not found")
        }

        if (Date.now() > foundedEmail.otpTime) {
            await User.update({ otpTime: null }, { where: { email } });
            throw BaseError.UnAuthorized("OTP expired")
        }

        if (!otp || String(otp) !== String(foundedEmail.otp)) {
            throw BaseError.UnAuthorized("Wrong OTP");
        }

        await User.update({ isVerified: true }, { where: { email } });

        res.status(200).json({ message: 'Email verified' });
    } catch (error: any) {
        next(error)
    }
}


export const resendCode = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body
        const foundedEmail = await User.findOne({ where: { email } })

        if (!foundedEmail) {
            throw BaseError.UnAuthorized("User not found")
        }

        const randomNumbers = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 9) + 1).join("")
        const otpTimeNow = Date.now() + 120000

        await User.update({ otp: randomNumbers, otpTime: otpTimeNow }, { where: { email } });

        emailService(email, randomNumbers)

        res.status(200).json({ message: 'Code resent' });
    } catch (error: any) {
        next(error)
    }
}


export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, new_password } = req.body;

        const foundedUser = await User.findOne({ where: { email } });

        if (!foundedUser) {
            throw BaseError.UnAuthorized("User not found")
        }

        if (!foundedUser.isVerified) {
            throw BaseError.UnAuthorized("User is not verified")
        }

        const hashPassword = await bcrypt.hash(new_password, 10);

        await User.update(
            { password: hashPassword, isVerified: false }, { where: { email } }
        )

        res.status(200).json({
            message: "Success"
        });

    } catch (error: any) {
        next(error);
    }
};


export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.clearCookie("accessToken")
        res.clearCookie("refreshToken")

        res.status(200).json({ message: 'Logout successful' });
    } catch (error: any) {
        next(error);
    }
};


export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user) {
            throw BaseError.UnAuthorized("User not found")
        }

        const decodePassword = await bcrypt.compare(password, user.password)

        if (!decodePassword) {
            throw BaseError.UnAuthorized("Wrong password")
        }

        const payload = { id: user.id, username: user.username, email: user.email };
        const accessToken = accessTokenGenerate(payload);
        const refreshToken = refreshTokenGenerate(payload);

        res.cookie("accessToken", accessToken, { httpOnly: true, maxAge: 1000 * 60 * 20 });
        res.cookie("refreshToken", refreshToken, { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 7 });

        res.status(200).json({ message: 'Login successful' });
    } catch (error: any) {
        next(error);
    }
};

