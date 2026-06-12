import { AppDataSource } from '../db/data-source';
import { User } from '../db/entities/User';
import { RegisterDto } from '../dto/request/auth/register.dto';

class UserRepository {
  private userRepo;

  constructor() {
    this.userRepo = AppDataSource.getRepository(User);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = await this.userRepo.findOne({ where: { email } });
    return user;
  }

  async createUser(dto: RegisterDto) {
    const user = await this.userRepo.create({ ...dto });
    return this.userRepo.save(user);
  }
}

export const userRepository = new UserRepository();
