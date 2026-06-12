import { LoginDto } from '../dto/request/auth/login.dto';
import { RegisterDto } from '../dto/request/auth/register.dto';
import { UserModel } from '../model/user.model';
import { userRepository } from '../repositories/user.repository';
import bcrypt from 'bcryptjs';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { CustomError } from '../utils/custom-error';
import { config } from '../utils/config';
import { ErrorType } from '../utils/error-types';

class AuthService {
  async register(dto: RegisterDto) {
    const { email, password } = dto;
    const foundUser = await userRepository.getUserByEmail(email);

    if (foundUser) {
      throw new CustomError(ErrorType.ALREADY_HAVE_AN_ACCOUNT);
    }

    const hashPassword = await bcrypt.hash(password, 4);
    const user = await userRepository.createUser({ email, password: hashPassword });

    const tokens = this.generateTokens(user);

    return { ...tokens };
  }

  async login(dto: LoginDto) {
    const { email, password } = dto;

    const foundUser = await userRepository.getUserByEmail(email);

    if (!foundUser) {
      throw new CustomError(ErrorType.NOT_REGISTERED);
    }

    const isPasswordValid = bcrypt.compare(password, foundUser.password);

    if (!isPasswordValid) {
      throw new CustomError(ErrorType.WRONG_PASSWORD);
    }

    const tokens = this.generateTokens(foundUser);

    return { ...tokens };
  }

  async refresh(refreshToken: string) {
    const rawData = jwt.verify(refreshToken, config.jwt.refreshSecret);

    if (!this.isPayloadRight(rawData)) {
      throw new CustomError(ErrorType.NOT_AUTHORIZED);
    }

    const tokens = this.generateTokens(rawData);

    return { tokens, user: { email: rawData.email } };
  }

  private generateTokens(user: UserModel | Omit<UserModel, 'password'>) {
    const { id, email } = user;
    const accessToken = jwt.sign({ id, email }, config.jwt.accessSecret, { expiresIn: 15 * 60 });
    const refreshToken = jwt.sign({ id, email }, config.jwt.refreshSecret, { expiresIn: 60 * 60 });

    return { accessToken, refreshToken };
  }

  private isPayloadRight(payload: string | JwtPayload): payload is { id: number; email: string } {
    return !!payload && typeof payload === 'object';
  }
}

export const authService = new AuthService();
